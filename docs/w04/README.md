# W04 – Két megbeszélés összehasonlítása

Az **Összehasonlítás** menüben két saját megbeszélés átiratát vagy összefoglalóját lehet egymás mellett megnézni. Balra a törlések, jobbra a hozzáadások vannak kiemelve.

## Letöltés

```sh
git clone --branch integration/w04-m04 https://github.com/L1dy4/WebMob_alk_projekt.git
cd WebMob_alk_projekt
```

## Helyi indítás Windows alatt

A teljes alkalmazáshoz .NET SDK 10, 64 bites Python 3.12, Ollama és a [kiinduló rendszer AI-modelljei](../../OmegaAI_Install_API/README_HU.md) szükségesek. A webes tesztekhez Node.js 24 és npm is kell.

1. Az `OmegaAI_Install_API` mappában futtasd a `TELEPITES.bat CHECK`, majd a `TELEPITES.bat INSTALL` parancsot. A helyi OmegaAI telepítési mappájában indítsd el az `INDITAS_QWEN_4B.bat` vagy az `INDITAS_QWEN_8B.bat` fájlt. Az OmegaAI címe `http://127.0.0.1:8768`.
2. Nyiss új PowerShell-ablakot a repó gyökerében. Az API mappájában hozz létre helyi konfigurációt a mintából.

   ```powershell
   Set-Location MeetingNotesAPI_NET10/MeetingNotesAPI
   New-Item -ItemType Directory -Force private
   Copy-Item private.example/meetingnotes.secrets.example.json private/meetingnotes.secrets.json
   ```

   A másolást friss telepítésnél végezd el. A `private/meetingnotes.secrets.json` fájlban a `MeetingNotes.OmegaAi.BaseUrl` legyen `http://127.0.0.1:8768`, az `ApiKey` mezőbe pedig az OmegaAI telepítési mappájában lévő `config/api-key.txt` tartalma kerüljön. A konfiguráció az API privát könyvtárában marad.
3. Ugyanebben a mappában futtasd a `09_UJ_FELHASZNALO.bat` fájlt a helyi tesztfiók létrehozásához, majd indítsd el a .NET API-t.

   ```powershell
   .\09_UJ_FELHASZNALO.bat
   dotnet run --no-launch-profile -- --urls http://127.0.0.1:5200
   ```

   Az API életjele a `http://127.0.0.1:5200/api/health/live` címen ellenőrizhető. A [fiókok és az SQLite beállításai](../../MeetingNotesAPI_NET10/MeetingNotesAPI/OLVASD_EL_SQLITE_HU.md) külön útmutatóban szerepelnek.
4. Egy új terminálban, a `MeetingNotes_HTML5` mappából futtasd a `python -m http.server 5500 --bind 127.0.0.1` parancsot. Nyisd meg a `http://127.0.0.1:5500` címet. Ehhez a címhez a [webkliens konfigurációja](../../MeetingNotes_HTML5/js/config.js) az alapértelmezett helyi API-t használja.
5. Jelentkezz be a tesztfiókkal, majd az **Összehasonlítás** menüben válassz két saját, feldolgozott megbeszélést. Mindkét kiválasztott megbeszéléshez legyen kész a vizsgált átirat vagy összefoglaló.

## Tesztelés

A `MeetingNotes_HTML5` mappából:

```sh
npm ci
npm test
npx playwright install chromium --only-shell
npm run test:browser
```

A [közös integrációs teszt](../../README.md#helyi-integrációs-ellenőrzés) a tényleges API-t és az OmegaAI szolgáltatást előkészített átiratokkal ellenőrzi. Ehhez a próbához az 5200-as, az 5500-as és a 8768-as helyi port legyen szabad.

## Ismert korlátok

Rövid szövegnél szó- és írásjelszintű, hosszabb szövegnél sorszintű az összevetés. Nagyon nagy eltérésnél a két teljes szöveg változásként jelenhet meg, hogy a számítás ideje korlátos maradjon.

[Sikeres webes CI](https://github.com/L1dy4/WebMob_alk_projekt/actions/runs/47666861812) · [Sikeres integrációs CI](https://github.com/L1dy4/WebMob_alk_projekt/actions/runs/47666861823) · [Fejlesztői leírás](fejlesztoi.md) · [Tesztesetek](teszteles.md)
