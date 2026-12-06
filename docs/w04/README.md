# W04 – Két megbeszélés összehasonlítása

A webes menüben az **Összehasonlítás** képernyőn válassz két saját megbeszélést, majd átiratot vagy összefoglalót. Balra a törlések, jobbra a hozzáadások vannak kiemelve. Rövid szövegnél szó- és írásjelszintű, hosszabb szövegnél sorszintű az összevetés. Nagyon nagy eltérésnél a két teljes szöveg változásként jelenik meg, hogy a számítás ideje korlátos maradjon.

## Indítás

1. Klónozd a [WebMob repót](https://github.com/L1dy4/WebMob_alk_projekt).
2. A helyi rendszerhez .NET SDK 10, Python 3.12 és a kiinduló rendszer által igényelt AI-modellek és Ollama szükségesek. Az eredeti telepítési leírás az [OmegaAI](../../OmegaAI_Install_API/README_HU.md) és a [MeetingNotesAPI](../../MeetingNotesAPI_NET10/MeetingNotesAPI/README_HU.md) könyvtárban található.
3. Indítsd az OmegaAI-t a 8768-as, a MeetingNotesAPI-t az 5200-as porton. A közös szerverkulcsot helyi konfigurációban állítsd be.
4. A `MeetingNotes_HTML5` mappában futtasd a `python3 -m http.server 5500` parancsot, majd nyisd meg a `http://localhost:5500` címet. A böngésző API-alapcíme a `js/config.js` fájlban van. Mindkét szolgáltatásnál ugyanazt a hostnevet használd.
5. Jelentkezz be, és használj két olyan saját feldolgozást, amelyhez van átirat vagy összefoglaló.

## Tesztek

Node.js 24 és Python 3.12. A `MeetingNotes_HTML5` mappából:

```sh
npm ci
npm test
npx playwright install chromium --only-shell
npm run test:browser
```

[Automatikus futások](https://github.com/L1dy4/WebMob_alk_projekt/actions/workflows/web.yml) · [Fejlesztői leírás](fejlesztoi.md) · [Tesztesetek](teszteles.md)
