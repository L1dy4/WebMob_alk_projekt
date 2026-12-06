# M04 tesztelési jegyzőkönyv

| ID | Előfeltétel és lépés | Elvárt eredmény | Tényleges eredmény és státusz |
| --- | --- | --- | --- |
| M04-01 | API 35, naptárapp, saját megbeszélés. A részletezőn nyomd meg a gombot. | Szerkeszthető naptárűrlap jelenik meg címmel és időpontokkal. | A tényleges naptárappos ellenőrzés még nem futott. |
| M04-02 | Kotlin egységteszt UTC-eltolással, éjfél közeli kezdéssel és nyári/téli időpontokkal. | Az esemény helyes abszolút időpontokkal rendelkezik. | Sikeres, helyi Gradle-egységteszt. |
| M04-03 | Naptárt nem tartalmazó eszközön nyomd meg a gombot. | Magyar hibaüzenet, az alkalmazás nyitva marad. | Manuális teszt még nem futott. |
| M04-04 | Kotlin egységteszt hiányzó időtartamra és érvénytelen kezdésre. | Hiányzó időtartamra 60 perc, érvénytelen időpontra nincs esemény. | Sikeres, helyi Gradle-egységteszt. |
| M04-05 | Futtasd a Calendar Intent instrumentációs tesztjét API 35-ön. | Az Intent a cím, a kezdés, a befejezés és a becslés mezőit tartalmazza. | Az instrumentációs APK sikeresen lefordult. Az emulátoros futás még nincs igazolva. |
| M04-06 | Az előre kitöltött naptárűrlapot mentés nélkül zárd be. | A naptárban nem keletkezik esemény. | Manuális teszt még nem futott. |
