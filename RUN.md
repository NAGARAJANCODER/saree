# Running the NOOLAM site

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Sections

| Nav | Component |
| --- | --- |
| Home (hero + ticker) | `components/Hero.tsx`, `components/Ticker.tsx` |
| Six Moods | `components/SixMoods.tsx` |
| Try the Look | `components/TryTheLook.tsx` |
| Pick a Silk | `components/PickASilk.tsx` |
| The Rack + detail | `components/TheRack.tsx` |
| The Muse (film + reels) | `components/MuseFilm.tsx`, `components/MuseReels.tsx` |
| Bridal | `components/Bridal.tsx` |
| The Weave + footer | `components/TheWeave.tsx` |

All names, prices and colours live in `lib/data.ts`.

## Photos

The site ships with 4K Unsplash photography (sources in `public/images/CREDITS.md`).
Masters are up to 3840 px; `next/image` serves each screen a resized WebP, so pages stay light.
The Rack hangers are still drawn in code — swap in real product shots using the names below.

## Adding real photos and videos

Every picture is drawn in code (`components/art/`) until you drop a real file into `public/`.
The site picks it up automatically (any of `.jpg .jpeg .png .webp .avif`; videos `.mp4 .webm`), no code change needed.
Restart `npm run dev` / rebuild after adding files.

| What | File |
| --- | --- |
| Hero showroom | `public/images/hero/showroom.jpg` |
| Six moods | `public/images/moods/wedding-edit.jpg`, `kanchipuram-icons`, `banarasi-heirlooms`, `festive-radiance`, `zari-signatures`, `bridal-elan` |
| Try the Look models (transparent PNG best) | `public/images/looks/ivory-elephant.png` … (slug of each look in `lib/data.ts`) |
| Try the Look pieces | `public/images/looks/ivory-elephant-saree.png`, `-blouse`, `-choker`, `-jhumkas`, `-ottiyanam`, `-bangles` |
| Pick a Silk models | `public/images/silks/palace-check.png`, `bengal-garden`, `kanchi-rani` … |
| Rack hangers | `public/images/rack/noolam-temple-gold-brocade.png` (+ optional `-back.png`) — slug of the item name |
| Muse film | `public/videos/muse-film.mp4` (poster: `public/images/muse/film-poster.jpg`) |
| Muse side photos | `public/images/muse/left-1.jpg` … `left-4`, `right-1` … `right-4` |
| Reels | `public/images/reels/reel-01.jpg` … and `public/videos/reel-01.mp4` … |
| Bridal | `public/images/bridal/manjal-kalyanam-pattu.jpg` … (slug of each name) |
