# M04 – Megbeszélés felvétele a telefon naptárába

A megbeszélés részleteinél a **Hozzáadás a naptárhoz** gomb megnyitja a telefon naptárának előre kitöltött űrlapját. A felhasználó ott szerkesztheti és mentheti az eseményt. Ha az API nem ad időtartamot, az űrlap 60 percet kap, amelyet az eseményleírás becslésként jelöl.

## Indítás

1. Klónozd a [WebMob repót](https://github.com/L1dy4/WebMob_alk_projekt).
2. Android Studióban nyisd meg a `GDE_MeetingNotes_Android_Kotlin` mappát. A projekt JDK 17-et, Gradle 8.9-et, Android SDK 35-öt és Build Tools 35.0.0-t használ. Az app Android 8.0 vagy újabb rendszeren fut. A naptár megnyitásához külön naptárengedély nem kell. Az API-kapcsolathoz a projekt meglévő INTERNET engedélye szükséges.
3. Indítsd a [MeetingNotesAPI](../../MeetingNotesAPI_NET10/MeetingNotesAPI/README_HU.md) szolgáltatást és az OmegaAI-t. A MeetingNotes .NET API címét add meg a mobilalkalmazásban. Helyi Android-emulátoron ez rendszerint `http://10.0.2.2:5200`, telefonon a szerver helyi hálózati címe. Az OmegaAI-kulcs a szerver konfigurációjába kerül.
4. Jelentkezz be, nyiss meg egy kezdési időponttal rendelkező tesztmegbeszélést, és próbáld ki a gombot.

A projektmappából:

```sh
gradle :app:testDebugUnitTest :app:assembleDebug
gradle :app:connectedDebugAndroidTest
```

A debug APK helye `app/build/outputs/apk/debug/app-debug.apk`. Az instrumentációs teszthez indíts API 35-ös emulátort, vagy használj csatlakoztatott eszközt.

[Automatikus futások](https://github.com/L1dy4/WebMob_alk_projekt/actions/workflows/android.yml) · [Fejlesztői leírás](fejlesztoi.md) · [Tesztesetek](teszteles.md)
