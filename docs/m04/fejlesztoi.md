# M04 fejlesztői leírás

Az új gomb a meglévő megnyitott megbeszélés adataiból tölti ki a naptár űrlapját.

```mermaid
flowchart LR
  A["MeetingNotesAPI"] --> B["Megbeszélés részletei"]
  B --> C["Naptári adatok"]
  C --> D["Android naptárűrlap"]
  D --> E["Felhasználói mentés"]
```

| Követelmény | Megvalósítás |
| --- | --- |
| Cím, időpont, becslés | A részletező API `title`, `started_at` és `total_seconds` mezői. Hiányzó időtartamnál 60 perc és rövid megjegyzés. |
| Időzóna és éjfél | Az explicit UTC-eltolást megőrzi az időpont kiszámításakor. A korábbi, eltolás nélküli webes dátumokat a készülék időzónájában értelmezi. Átálláskor a nem létező helyi időpont hibát ad, a dupla időpont korábbi előfordulását választja. |
| Felhasználói jóváhagyás | Az `ACTION_INSERT` eseményszerkesztőt nyit meg, amelyben a felhasználó a döntéshozó. |
| Hiányzó naptár és adatok | Hiányzó vagy nem engedélyezett naptárnál és értelmezhetetlen kezdésnél magyar üzenet jelenik meg. |

Források az Android-projektben: `MainActivity.kt` (gomb és megnyitás), `MeetingCalendar.kt` (időpont és időtartam), `CalendarIntent.kt` (naptármezők). A `app/build.gradle.kts` kiegészült a tesztfüggőségekkel, a `.github/workflows/android.yml` workflow az egységtesztet, az APK-fordítást és az emulátoros tesztet futtatja.

| Csapattag | Tényleges hozzájárulás |
| --- | --- |
| 1. | Kitöltendő |
| 2. | Kitöltendő |
| 3. | Kitöltendő |
| 4. | Kitöltendő |
