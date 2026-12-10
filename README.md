# chat, is this peak?

Start with **Roast my taste** on the home page. Choose one to five titles, search for your films or shows, then submit the lineup for a short verdict from Miso. On the result, **Edit picks** reopens the pass and **New roast** starts a fresh one. **Share my roast** exports a 1080 × 1920 PNG cinema ticket with the verdict, selected titles and years, and the public site address. Browsers that support sharing image files open the device share sheet. Other browsers download the PNG. The image is drawn in the browser using the site’s local artwork and fonts.

The picker keeps its existing `/five/` address. It saves selections in this browser and can read passes from the original five-title game.

## Local development

Use Node.js 22.12 or later and npm.

```sh
npm ci
npm run dev
```

Run `npm test` to check the catalogue, saved passes, and verdicts. Build with `npm run build` and serve `dist/`, or use `npm run preview`.

## Catalogue

The checked-in snapshot contains 1,496 films and 161 shows. It includes English-language Hollywood films, Hindi cinema, South Korean dramas and anime. The picker reads the snapshot locally. Searching, loading artwork and generating a review require no API key or database service.

Each row in `src/library.json` records a title, year, format, category and a broad genre. Where available, alternate titles include the original script, and director names are searchable. New entries use their Wikidata item ID (for example, `Q132689` at `https://www.wikidata.org/wiki/Q132689`). The original 120 entries retain their saved-pass IDs. The catalogue draws on Wikidata film and television records, with popular titles selected by sitelink count and supplemented by individual picks. English Wikipedia article titles and short descriptions were used to check names and release years.

Wikimedia Commons posters and wordmarks are stored in `public/art/library/`. When adding one, record the author, source and license on the [artwork credits page](five/credits.html). Other titles use the club’s own illustrations or a genre sleeve from `public/art/sleeves/`. Fonts and their licenses are in `public/fonts/`.

Title-specific solo verdicts use catalogue IDs so remakes can get different jokes. The four landing samples in `src/picks.js` also supply their picker verdicts. Other title-specific notes live in `src/critic-notes.js`. The copy in `src/library-notes.js` covers the rest of the shelf by genre or director. For a group, `src/roast.js` first checks for an exact lineup or a specific connection among a majority of the picks. All verdicts have one headline and one punchline and stay stable on reload and export.
