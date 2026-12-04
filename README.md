# chat, is this peak?

Pick a favourite film or show and get a short, spoiler-free roast from Miso, the resident cat critic. The first release includes four illustrated picks. The verdicts are written in advance and the entire interaction runs in the browser.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Build the static site with `npm run build`. Serve the generated `dist/` directory, or use `npm run preview` locally. Film metadata and verdicts live in `src/picks.js`. Fonts are self-hosted, with their licenses in `public/fonts/`.
