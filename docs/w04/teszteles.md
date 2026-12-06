# W04 tesztelési jegyzőkönyv

| ID | Előfeltétel és lépés | Elvárt eredmény | Tényleges eredmény és státusz |
| --- | --- | --- | --- |
| W04-01 | Futtasd az egységtesztet két azonos magyar szöveggel. | Nincs hozzáadás vagy eltávolítás. | Sikeres, helyi Node.js. |
| W04-02 | Futtasd az egységtesztet eltérő, többsoros magyar szövegekkel. | Mindkét változás jelölve, a forrásszöveg visszaállítható. | Sikeres, helyi Node.js. |
| W04-03 | Futtasd a hosszú szöveges egységtesztet. | A megváltozott sor elkülönül, a változatlan szöveg megmarad. | Sikeres, helyi Node.js. |
| W04-04 | Playwright alatt válassz két megbeszélést HTML-szerű szöveggel, majd válts összefoglalóra és jelentkezz ki. | A cím, dátum és különbségek látszanak, a HTML szöveg marad, az azonos összefoglalók jelöletlenek, kijelentkezéskor az adatok törlődnek. | Sikeres, helyi Playwright és Chromium. |
| W04-05 | Playwright alatt válassz folyamatban lévő megbeszélést. | A meglévő oldal olvasható, a másikon állapotüzenet látszik. | Sikeres, helyi Playwright és Chromium. |
| W04-06 | Playwright alatt az egyik eredmény kérésére 503-as választ adj. | A képernyő érthető hibaüzenetet ad. | Sikeres, helyi Playwright és Chromium. |
| W04-07 | Playwright alatt válts nézetet egy késleltetett válasz alatt. | A választott új nézet eredménye megmarad. | Sikeres, helyi Playwright és Chromium. |
| W04-08 | Indítsd el a teljes helyi HTTP-stacket szintetikus átiratokkal, majd jelentkezz be böngészőből és hasonlíts össze két tételt. | A tulajdonos két megbeszélése összevethető, a másik fiók tétele nem szerepel a listában. | Sikeres, valódi .NET API, SQLite és OmegaAI HTTP szolgáltatás. Az átiratok előkészített tesztadatok. |

[Webes CI](https://github.com/L1dy4/WebMob_alk_projekt/actions/runs/47666861812) · [Valódi szerveres integráció CI](https://github.com/L1dy4/WebMob_alk_projekt/actions/runs/47666861823)
