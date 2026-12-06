"""Run the real local API stack against isolated synthetic meeting results."""
from contextlib import ExitStack
from http.cookiejar import CookieJar
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.error import HTTPError, URLError
from urllib.request import HTTPCookieProcessor, Request, build_opener, urlopen
import hashlib
import json
import os
import secrets
import shutil
import sqlite3
import subprocess
import sys
import time

DOTNET = os.environ.get("DOTNET_BIN", "dotnet")
BASE_URL = "http://127.0.0.1:5200/api"
START = "2026-07-12T23:45:00+02:00"
OWNER_A, OWNER_B = "w04-first@example.invalid", "w04-second@example.invalid"
FIRST, SECOND, PRIVATE = ("1" * 32, "2" * 32, "3" * 32)


def wait_for(url, process, log):
    for _ in range(120):
        if process.poll() is not None:
            raise RuntimeError(log.read_text())
        try:
            with urlopen(url, timeout=1) as response:
                if response.status == 200:
                    return
        except (TimeoutError, URLError):
            time.sleep(0.25)
    raise RuntimeError(f"No response at {url}: {log.read_text()}")


def start(stack, name, args, folder, env):
    log = folder / f"{name}.log"
    with log.open("wb") as stream:
        process = subprocess.Popen(args, cwd=folder, env=env, stdout=stream, stderr=subprocess.STDOUT)

    def stop():
        if process.poll() is None:
            process.terminate()
            try:
                process.wait(timeout=10)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait()

    stack.callback(stop)
    return process, log


def log_in(email, password):
    browser = build_opener(HTTPCookieProcessor(CookieJar()))
    with browser.open(BASE_URL + "/auth/csrf") as response:
        csrf = json.load(response)["csrfToken"]
    request = Request(BASE_URL + "/auth/login", data=json.dumps({
        "email": email, "password": password
    }).encode(), headers={"Content-Type": "application/json", "X-CSRF-TOKEN": csrf})
    with browser.open(request) as response:
        assert json.load(response)["email"] == email
    return browser


def get(browser, path):
    with browser.open(BASE_URL + path) as response:
        return response.read().decode()


def run(root):
    project = root / "MeetingNotesAPI_NET10/MeetingNotesAPI"
    assembly = project / "bin/Debug/net10.0/MeetingNotesAPI.dll"
    omega_app = root / "OmegaAI_Install_API/app"
    with TemporaryDirectory(prefix="meetingnotes-fixtures-") as workdir, ExitStack() as stack:
        folder = Path(workdir)
        omega = folder / "omega"
        config = omega / "config"
        config.mkdir(parents=True)
        key = secrets.token_hex(32)
        (config / "api-key.txt").write_text(key)
        for file in ("appsettings.json", "api-frontend-cors.json"):
            shutil.copyfile(project / file, folder / file)

        env = dict(os.environ, ASPNETCORE_ENVIRONMENT="Development",
                   MeetingNotes__OmegaAi__ApiKey=key, PYTHONPATH=str(omega_app), OFFLINEAI_HOME=str(omega))
        password = "Fixture-" + secrets.token_hex(12) + "aA1!"
        for email in (OWNER_A, OWNER_B):
            subprocess.run([DOTNET, str(assembly), "--create-user"], cwd=folder, check=True,
                           env=dict(env, MEETINGNOTES_NEW_USER_EMAIL=email, MEETINGNOTES_NEW_USER_PASSWORD=password))

        with sqlite3.connect(folder / "private/meetingnotes-auth.sqlite") as db:
            users = dict(db.execute("SELECT Email, Id FROM AspNetUsers"))
            for job, email, title, transcript in (
                (FIRST, OWNER_A, "Első próba", "Régi döntés. <b>Szöveg.</b>"),
                (SECOND, OWNER_A, "Második próba", "Új döntés. <b>Szöveg.</b>"),
                (PRIVATE, OWNER_B, "A másik fiók megbeszélése", "Másik fiók"),
            ):
                owner = users[email]
                db.execute("INSERT INTO MeetingJobs (Id, OwnerId, Title, CreatedAtUtc) VALUES (?, ?, ?, ?)",
                           (job, owner, title, "2026-07-12 21:45:00"))
                job_dir = omega / "data/jobs" / job
                job_dir.mkdir(parents=True)
                (job_dir / "job.json").write_text(json.dumps({
                    "id": job, "owner_id": "p-" + hashlib.sha256(owner.encode()).hexdigest()[:48], "title": title, "started_at": START,
                    "created_at_utc": "2026-07-12T21:45:00Z", "status": "completed", "total_seconds": 1800,
                }), encoding="utf-8")
                (job_dir / "transcript.txt").write_text(transcript, encoding="utf-8")
                (job_dir / "summary.txt").write_text("Közös összefoglaló.", encoding="utf-8")

        service, log = start(stack, "omega", [sys.executable, "-m", "uvicorn", "offlineai.main:app",
                             "--host", "127.0.0.1", "--port", "8768"], folder, env)
        wait_for("http://127.0.0.1:8768/health/live", service, log)
        service, log = start(stack, "dotnet", [DOTNET, str(assembly), "--urls", "http://127.0.0.1:5200"], folder, env)
        wait_for(BASE_URL + "/health/live", service, log)
        browser = log_in(OWNER_A, password)
        assert {job["id"] for job in json.loads(get(browser, "/meetings"))} == {FIRST, SECOND}
        assert get(browser, f"/meetings/{FIRST}/transcript").startswith("Régi")
        assert get(browser, f"/meetings/{SECOND}/transcript").startswith("Új")
        assert get(browser, f"/meetings/{FIRST}/summary") == get(browser, f"/meetings/{SECOND}/summary")
        other = log_in(OWNER_B, password)
        assert {job["id"] for job in json.loads(get(other, "/meetings"))} == {PRIVATE}
        try:
            get(other, f"/meetings/{FIRST}/transcript")
        except HTTPError as error:
            assert error.code == 404
        else:
            raise AssertionError("Another account could read the meeting transcript")
        detail = json.loads(get(browser, f"/meetings/{FIRST}"))
        assert (detail["title"], detail["started_at"], detail["total_seconds"]) == ("Első próba", START, 1800)
        print("Real API and SQLite: owned list, transcript, summary and calendar metadata verified with synthetic fixtures.")
        if "--browser" in sys.argv:
            subprocess.run(["npm", "run", "test:browser"], cwd=root / "MeetingNotes_HTML5", check=True,
                           env=dict(os.environ, MEETINGNOTES_LIVE_USER=OWNER_A, MEETINGNOTES_LIVE_PASSWORD=password))


if __name__ == "__main__":
    run(Path(sys.argv[1]).resolve())
