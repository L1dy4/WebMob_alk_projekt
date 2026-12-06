# GDE MeetingNotes – Web és mobil beadandók

A projekt az egyetemi GDE MeetingNotes kiadására épül.

| Funkció | Útmutató |
| --- | --- |
| W04 – Két megbeszélés összehasonlítása | [Webes beadandó](docs/w04/README.md) |
| M04 – Megbeszélés felvétele a telefon naptárába | [Mobilos beadandó](docs/m04/README.md) |

## Helyi integrációs ellenőrzés

.NET SDK 10, Python 3.12, Node.js 24 és Chromium szükséges.

```sh
python -m pip install -r OmegaAI_Install_API/app/requirements-api.txt
dotnet build MeetingNotesAPI_NET10/MeetingNotesAPI/MeetingNotesAPI.csproj
(cd MeetingNotes_HTML5 && npm ci && npx playwright install chromium --only-shell)
python tests/integration_meetingnotes.py . --browser
```

A próba ideiglenes SQLite-adatbázist, két tesztfiókot és előkészített átiratokat használ. A valódi .NET és Python szolgáltatások a helyi 5200-as és 8768-as portot foglalják. A teljes AI-modelllánc futtatásához külön próba szükséges. A böngészős teszt emellett a HTML megjelenítését és a saját adatok szűrését vizsgálja. A mobilos integráció API-oldali ellenőrzése a naptárhoz érkező mezőkig tart.

[GitHub Actions](https://github.com/L1dy4/WebMob_alk_projekt/actions) · [Lezárási lista](docs/ellenorzolista.md) · [Elevator Pitch vázlatok](docs/elevator-pitch.txt)
