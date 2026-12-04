# AssetRipper Online — APK beta

Wgraj `index.html`, `style.css`, `app.js`, `worker.js` do głównego katalogu repozytorium GitHub Pages (zastąp poprzednie wersje).

Aplikacja otwiera APK jako ZIP w przeglądarce i wyszukuje luźne SerializedFiles (`.assets`, `globalgamemanagers`, `level*`) oraz paczki UnityFS. Następnie odczytuje zasoby biblioteką unity-asset-reader; tekstury można podglądać i zapisać jako PNG, TextAsset jako TXT.

**Ograniczenie:** standardowe `assets/bin/Data/data.unity3d` w wielu Androidowych buildach jest kontenerem Unity Archive. `unity-asset-reader` jawnie nie obsługuje UnityArchive, więc w takich APK ta główna zawartość zostanie pominięta. Działa to dla APK zawierających obsługiwane luźne pliki Unity lub UnityFS AssetBundles (np. część StreamingAssets/Addressables). Pełna ekstrakcja dowolnego APK wymaga silnika obsługującego Unity Archive, split APK/OBB, szyfrowanie i zależności.

Wybieraj tylko pliki, do których masz prawo dostępu. Duże APK mogą przekroczyć pamięć telefonu.
