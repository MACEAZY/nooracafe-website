# Noora Cafe — website

Vite + GSAP (ScrollTrigger) + Lenis smooth scroll. Two pages: `/` (home) and `/branches`.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Deploy to Vercel
Import the folder/repo in Vercel — it auto-detects Vite (`vercel.json` is included: build `npm run build`, output `dist`, clean URLs so `/branches` works). Or with the CLI: `npx vercel` then `npx vercel --prod`.

## Where things live
- `index.html` / `branches.html` — page markup
- `src/shared.js` — header, footer, branch data, smooth scroll, cursor, magnetic buttons, text splitting
- `src/main.js` — home page motion (preloader, hero steam, ticker, Great Taste, product switcher, horizontal drinks, scroll-driven truck)
- `src/branches.js` — branches page + "find the nearest one" (browser geolocation)
- `src/styles.css` — all styles
- `public/img/` — images (swap in higher-resolution product photos with the same file names)

## Notes
- Truck route points are in `ROAD` in `src/main.js` (stage % coordinates, one per branch).
- Branch coordinates in `BRANCHES` (`src/shared.js`) are approximate area centres — replace with exact pins for precise "nearest" results.
- Respects `prefers-reduced-motion`.
