# AssetRipper Online — ekstraktor w przeglądarce

Wgraj cztery pliki z tego folderu (`index.html`, `style.css`, `app.js`, `worker.js`) do głównego katalogu repozytorium GitHub Pages, zastępując poprzednie wersje.

Aplikacja używa biblioteki open-source `unity-asset-reader` z jsDelivr. Analiza odbywa się w przeglądarce; wybrane pliki nie są przesyłane do naszego serwera. Wspiera tylko część formatów i klas Unity. Obecna wersja listuje obiekty i umożliwia podgląd/eksport Texture2D oraz odczyt TextAsset. Nie jest pełnym zamiennikiem AssetRippera.

Dla wygody analizuj najpierw małe pliki. Biblioteka działa w Web Workerze, ale duże pliki nadal mogą zużywać dużo pamięci telefonu.

Źródło: https://github.com/fatal10110/unity-asset-reader (sprawdź licencję biblioteki przed dalszą dystrybucją).
