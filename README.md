# The Outfit Lab

The Outfit Lab is an interactive fashion styling studio built with HTML, CSS, and vanilla JavaScript. Explore an 80-piece wardrobe, combine clothing in a four-piece flat lay, and save your favorite outfits in a personal lookbook.

## Features

- Browse 20 tops, 20 bottoms, 20 pairs of shoes, and 20 bags.
- Change one piece at a time, try five fashion moods, or generate a new look with Surprise Me.
- Search within a category, mark individual favorites, and filter for favorites.
- Name, save, reopen, and delete outfits. Editing a reopened look leaves the original saved version intact.
- Use the Studio and Lookbook on desktop and mobile.

## On Model preview

Flat Lay opens by default with all 80 items. Choose **On Model** for 24 compatible pieces, with six per category and five curated model outfits. Both views share your selected pieces. If a look contains unsupported items, On Model lists the affected categories and offers to load a compatible outfit. Saved looks keep their four item IDs and use flat-lay previews in My Lookbook.

The preview layers pre-aligned transparent WebP garments over one original, photorealistic model portrait. Each layer uses the same 1024 × 1536 coordinate space. The assets were prepared offline. This is an approximate styling preview for one pose, and garment drape, proportion, and carrying style can differ from the flat-lay image.

## Run locally

Open `dist/index.html` in a modern browser. In the downloadable bundle, open `index.html` directly. Keep `style.css`, `script.js`, and the `js/` and `assets/` folders beside the HTML file.

For predictable browser storage behavior, you can also run `python -m http.server 8000 --directory dist` from the repository root and visit `http://localhost:8000`. If you extracted the ZIP, run `python -m http.server 8000` from the extracted folder. There are no dependencies or build steps.

## JavaScript files

| File | Responsibility |
| --- | --- |
| `script.js` | App startup, shared outfit state, mood selection, and Surprise Me |
| `js/catalog.js` | Clothing catalog, categories, and Flat Lay mood presets |
| `js/storage.js` | Local storage keys, safe reads, and saved-look validation and writes |
| `js/rendering.js` | Shared DOM controls, image fallback, and Flat Lay rendering |
| `js/model-view.js` | Model-compatible pieces, mode switch, presets, and garment layers |
| `js/wardrobe.js` | Wardrobe grid, category tabs, search, and favorites |
| `js/lookbook.js` | Saved outfit cards, save dialog, and Studio/Lookbook navigation |

The deferred scripts load in the order listed in `index.html`, with `script.js` starting the app after its dependencies load. This lets the app open directly from a local file.

## Screenshots

- [Old Money on the model](docs/outfit-lab-old-money.jpg)
- [Soft Girl on the model](docs/outfit-lab-soft-girl.jpg)
- [Model View acceptance checklist](docs/model-view-checklist.md)

## Browser storage

Saved looks store a unique ID, name, and four clothing IDs under `outfitLabLooks`. Favorites store item IDs under `outfitLabFavorites`. Data is specific to the browser profile and site address. It does not sync across devices, and clearing browser site data removes it. Some browsers handle storage for files opened directly differently, so use the local server if saving is unavailable there.

The wardrobe uses local, generated WebP product images. The site has no accounts or backend.
