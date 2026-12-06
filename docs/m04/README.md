# M04 – Megbeszélés felvétele a telefon naptárába

A megbeszélés részleteinél a **Hozzáadás a naptárhoz** gomb megnyitja a telefon naptárának előre kitöltött űrlapját. A felhasználó ott szerkesztheti és mentheti az eseményt.

## Letöltés

```sh
git clone --branch integration/w04-m04 https://github.com/L1dy4/WebMob_alk_projekt.git
cd WebMob_alk_projekt
```

## Helyi indítás

1. Android Studióban nyisd meg a `GDE_MeetingNotes_Android_Kotlin` mappát. Szükséges a JDK 17, a Gradle 8.9, az Android SDK 35 és a Build Tools 35.0.0. Az alkalmazás Android 8.0 vagy újabb rendszeren fut. A naptárűrlap megnyitásához külön naptárengedély nem kell. Az API-kapcsolathoz a meglévő `INTERNET` engedély szükséges.
2. Az OmegaAI telepítéséhez, a szerverkulcs beállításához és a tesztfiók létrehozásához kövesd a [közös backend indítási lépéseit](../w04/README.md#helyi-indítás-windows-alatt). A mobilos próbához elegendő az 1–3. lépés. Az API-hoz .NET SDK 10, a teljes OmegaAI rendszerhez 64 bites Python 3.12 és Ollama szükséges.
3. Állítsd be a mobilalkalmazásban a **MeetingNotesAPI címét**. Az alapcímet add meg `/api` végződés nélkül.

   | Eszköz | API-alapcím és beállítás |
   | --- | --- |
   | Android-emulátor ugyanazon a gépen | `http://10.0.2.2:5200`. A .NET API maradhat a gép helyi `127.0.0.1:5200` címén. |
   | Fizikai telefon | Például `http://192.168.1.20:5200`. Telefon és kiszolgáló legyen ugyanazon a megbízható helyi hálózaton. Az API mappájában indítsd a `dotnet run --no-launch-profile -- --urls http://192.168.1.20:5200` paranccsal, a példa cím helyére írva a gép helyi IPv4-címét. Ha a tűzfal blokkolja a kapcsolatot, az 5200-as portot csak a helyi hálózatról engedélyezd. |

   A mobilapp **API-kapcsolat ellenőrzése** gombjával ellenőrizheted a beállítást. Az OmegaAI szerverkulcs a .NET API privát konfigurációjába kerül.
4. Jelentkezz be a tesztfiókkal. Nyiss meg egy érvényes kezdési időponttal rendelkező tesztmegbeszélést, és próbáld ki a **Hozzáadás a naptárhoz** gombot.

## Fordítás és tesztelés

Parancssori futtatáshoz a telepített Gradle 8.9 legyen elérhető a `PATH`-on. Futtasd a projekt mappájából:

```sh
gradle :app:testDebugUnitTest :app:assembleDebug
gradle :app:connectedDebugAndroidTest
```

A debug APK helye `app/build/outputs/apk/debug/app-debug.apk`. Az instrumentációs teszthez indíts API 35-ös emulátort, vagy használj csatlakoztatott eszközt.

## Ismert korlátok és ellenőrzés

Hiányzó időtartamnál az űrlap 60 percet kap, amelyet az eseményleírás becslésként jelöl. Az instrumentációs teszt ellenőrzi a naptárnak átadott címet és időpontokat. A tényleges naptárűrlap megnyitása, mentés nélküli bezárása és a naptárapp hiányának próbája még nyitott a [tesztjegyzőkönyvben](teszteles.md).

[Sikeres Android build és emulátorteszt](https://github.com/L1dy4/WebMob_alk_projekt/actions/runs/47666861830) · [Sikeres szerveres integrációs CI](https://github.com/L1dy4/WebMob_alk_projekt/actions/runs/47666861823) · [Fejlesztői leírás](fejlesztoi.md) · [Tesztesetek](teszteles.md)
