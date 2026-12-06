# W04 fejlesztői leírás

Az alapalkalmazás egyetlen megbeszélés átiratát vagy összefoglalóját jelenítette meg. A W04 új, kéthasábos nézetet ad hozzá.

```mermaid
flowchart LR
  A["Összehasonlítás"] --> B["MeetingNotesAPI"]
  B --> C["SQLite tulajdonosi lista"]
  B --> D["OmegaAI eredmények"]
```

| Követelmény | Megvalósítás |
| --- | --- |
| Két saját megbeszélés | Az autentikált lista tölti fel a két kiválasztót. Mindkét eredmény saját azonosítóját a meglévő szerver ellenőrzi. |
| Cím, dátum és szöveg | A lista címe, az eredmény `started_at` mezője és a `transcript` vagy `summary` végpont szövege jelenik meg. Hiányzó kezdésnél a rögzítés ideje külön feliratot kap. |
| Egyezés és változás | A helyben tárolt BSD-licencű jsdiff 8.0.4 jelöli az egyező, törölt és hozzáadott részeket. A diff DOM-elemeket és `textContent`-et használ. |
| Hiány és hibakezelés | Állapotüzenet jelzi a folyamatban lévő feldolgozást, a hiányzó eredményt és a hálózati hibát. Navigáláskor, választásváltáskor és kijelentkezéskor a korábbi kérések megszakadnak. |

Érintett források a `MeetingNotes_HTML5` alatt: `index.html`, `css/site.css`, `js/app.js`, `js/comparison.js`, `js/vendor/jsdiff.js`, `js/vendor/jsdiff.LICENSE`. Tesztelés: `tests/comparison.test.cjs`, `tests/comparison.browser.cjs`, `package.json`, `package-lock.json`. CI: `.github/workflows/web.yml`.

| Csapattag | Tényleges hozzájárulás |
| --- | --- |
| 1. | Kitöltendő |
| 2. | Kitöltendő |
| 3. | Kitöltendő |
| 4. | Kitöltendő |
