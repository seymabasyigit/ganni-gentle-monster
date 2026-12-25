# GANNI × GENTLE MONSTER (fictional concept)

One-page campaign microsite. React 19, TypeScript, Tailwind CSS 4, Vite. Not affiliated with either brand; nothing is for sale.

![The home page: three models in a concrete showroom under the title Caught Looking](docs/preview.jpg)

Concept design idea by Şeyma Başyiğit.

## Run it

Needs Node.js 22.

    npm install
    npm run dev            # local development
    npm run build          # dist/ (serve it from any static host)
    npm run build:single   # dist-single/index.html, everything in one file

The single-file build carries the clips as image frames (`src/frames`) so it also plays in sandboxed previews. The packs are not in the repository: before the first `build:single`, and after changing an MP4, run `python3 scripts/make-frames.py` (needs opencv-python and Pillow).

Motion follows the device's reduced-motion setting until the visitor uses the Motion button in the header.

## Publish with GitHub Pages

Extract the ZIP and commit its contents at repository root on main. In Settings → Pages choose Deploy from a branch → main → / (root). The included index.html is a prebuilt snapshot using src/assets, public/media and fonts directly. Keep the directory structure intact.

For development, Vite reads source-index.html. After editing React code, run npm ci and npm run build, then deploy the contents of dist to a separate Pages branch and switch Pages to that branch. The original Actions workflow is archived as deploy.yml.example and is inactive.

## Swapping assets

Replace a file in `src/assets` with another of the same name and rebuild.

| Files | Used for |
| --- | --- |
| `slider-01.jpg` … `slider-08.jpg` | Hero slides, in the order set in `src/data/slides.ts`; 07 is also in the footer. `slider-0N-m.jpg` (square, `scripts/make-hero-phone.py`) is shown whole on upright screens |
| `front-liquid.jpg` | Exact front of LIQUID 01 for the home page; its film has no frames for the last 35° |
| `poster-<clip>.jpg` | Still shown until its clip has loaded |
| `flat-*.jpg` | Product photos with the backdrop evened to the page grey: `python3 scripts/make-flat.py <name>` |
| `flat-case-*.jpg` | Cases, also shown on the home page once the three frames have turned (`src/components/Frames.tsx`) |
| `parts-liquid.webp`, `parts-liquid-m.webp` | Technical drawing on the LIQUID 01 page, wide and phone versions |
| `case-*.jpg`, `charm-*.jpg`, `card-*.webp`, `<product>-N.jpg` | Cases, blind box mirrors, name cards, product photos |
| `liquid-bare.jpg`, `part-*.webp`, `tips-*.webp` | LIQUID 01 customizer: bare frame, single charms, tip colours (`scripts/make-charms.py`, `scripts/make-tips.py`) |
| `cut-charm-*.webp` | The seven mirrors without a background, made by `scripts/make-cutouts.py` |
| `set-*.jpg` | The three example builds, and the source the charms are cut from |

Product pages open at `#liquid-01`, `#fold-01`, `#classic-01`, `#mirror-charm-blind-box` and `#atelier-hand-mirror`.

## Films

All six live in `public/media` and are listed once, in `src/data/media.ts`:

| File | Used for |
| --- | --- |
| `liquid-01-orbit.mp4`, `fold-01-orbit.mp4`, `classic-01-orbit.mp4` | Turntables on the product pages, and the three frames turning together on the home page (`src/components/Frames.tsx`) |
| `fold-01-action.mp4`, `blindbox-unbox.mp4`, `hand-mirror.mp4` | Folding view beside FOLD 01's auto-orbit, scroll films on the home page (`src/components/FilmScene.tsx`), the play-in-view films on the product pages, and the blind box and hand mirror turntables |

`src/lib/player.ts` keeps one muted decoder per file and copies its frame to every canvas that shows it. `src/lib/turn.ts` keeps one angle per product, shared by every view of it. If a file can't load, the poster stays and its path is shown and logged.

Encode clips with every frame as a keyframe, or scrubbing will stutter:

    ffmpeg -i in.mp4 -an -vf scale=1280:-2 -c:v libx264 -crf 25 -g 1 -pix_fmt yuv420p -movflags +faststart out.mp4

If a new clip has a different length or turns at a different pace, update its frame count and cuts in `src/data/media.ts`, and its presets in `src/data/products.ts` (`turn`).

Copy, prices and specs: `src/data/products.ts`. Slides and their links: `src/data/slides.ts`. Colours and type: `@theme` in `src/index.css`.

## Rights

GANNI and Gentle Monster are trademarks of their owners. This is an unofficial design exercise, and no licence is granted for the brand names, pictures or films in this repository.
