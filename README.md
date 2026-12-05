# chat, is this peak?

Pick a favourite film or show and get a short, spoiler-free roast from Miso, the resident cat critic. Visit `/five/` to search 120 titles, choose four favourites and one distinct comfort rewatch, and edit the screening pass. The pass is saved in this browser when local storage is available. The home page retains the four illustrated sample roasts. The verdicts are written in advance and the entire interaction runs in the browser.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Build the static site with `npm run build`. Serve the generated `dist/` directory, or use `npm run preview` locally. Film metadata and verdicts live in `src/picks.js`. Fonts are self-hosted, with their licenses in `public/fonts/`.
