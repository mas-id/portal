# Mazaya Landing Page Mockup — Local Image Pack

## Contents
- `index.html` — the revised responsive mockup, configured to load local images.
- `download-images.ps1` — downloads the six Unsplash photos into `assets/`.
- `assets/` — destination folder for the downloaded images.

## Setup (Windows / PowerShell)
1. Extract this ZIP file.
2. Open PowerShell in the extracted folder.
3. Run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\download-images.ps1
   ```

4. Open `index.html` in your browser.

The image downloader requires an internet connection. The HTML uses relative paths after download, so the page will continue to work offline once the images are present. Google Fonts are still loaded externally; you can replace them with locally hosted font files later.

## Image source
All six photographs are served from Unsplash. They are demo imagery; review the current Unsplash License and the individual photo pages before using them in a production/commercial website. Replace them with brand-approved images before launch.
