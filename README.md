# chat, is this peak?

Pick a favourite film or show and get a short, spoiler-free roast from Miso, the resident cat critic. Visit `/five/` to search 120 titles, choose four favourites and one distinct comfort rewatch, and edit the screening pass. Choose **Roast my five** on the completed pass to read Miso’s verdict. The four favourites are paired by theme and the comfort rewatch gets a title-specific closing line. The pass is saved in this browser when local storage is available. The home page retains the four illustrated sample roasts. The verdicts are written in advance and the entire interaction runs in the browser.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Build the static site with `npm run build`. Serve the generated `dist/` directory, or use `npm run preview` locally. The catalogue lives in `src/catalogue.js`, with full-lineup review copy in `src/critic-notes.js` and pairing logic in `src/roast.js`. Fonts are self-hosted, with their licenses in `public/fonts/`.
