# chat, is this peak?

Pick four favourites and one comfort rewatch at `/five/`. Search by title, alternate title, year, or director. Narrow the shelf by category or format, then select **Roast my five** to hear from Miso. The pass is saved in this browser. The home page has four illustrated sample reviews.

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

The original titles have handwritten review notes in `src/critic-notes.js`. For the wider catalogue, `src/library-notes.js` uses genre and available credits to write spoiler-free observations. `src/roast.js` pairs the favourites by theme and gives the comfort rewatch the last word.
