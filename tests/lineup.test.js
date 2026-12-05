import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { byId, catalogue, categories, findTitles, normalise } from '../src/catalogue.js';
import { canPlace, newLineup, restoreLineup } from '../src/lineup.js';

const ids = catalogue.slice(0, 5).map(film => film.id);

test('at least a thousand distinct films, with shows counted separately', () => {
  assert.equal(byId.size, catalogue.length);
  assert.equal(new Set(catalogue.map(f => f.wikidata || f.id)).size, catalogue.length);
  assert.equal(new Set(catalogue.map(f => normalise(f.title) + '-' + f.year)).size, catalogue.length);
  assert.ok(findTitles('', '', 'film').length >= 1000);
  assert.equal(findTitles('', '', 'show').length + findTitles('', '', 'film').length, catalogue.length);
  for (const category of categories) assert.ok(findTitles('', category).length > 30);
  assert.equal(byId.get('spirited-away-2001').kind, 'film');
  assert.equal(byId.get('friends-1994').kind, 'show');
});

test('every visible cover resolves to a local image and sourced covers have a credit', () => {
  const credits = readFileSync(new URL('../five/credits.html', import.meta.url), 'utf8');
  for (const f of catalogue) {
    const image = f.art || (f.cover ? 'library/' + (f.wikidata || f.id) : 'sleeves/' + f.sleeve);
    assert.ok(existsSync(new URL('../public/art/' + image + '.webp', import.meta.url)), f.title);
    assert.ok(existsSync(new URL('../public/art/sleeves/' + f.sleeve + '.webp', import.meta.url)), f.title);
    if (f.cover) assert.ok(credits.includes('id="credit-' + (f.wikidata || f.id) + '"'), f.title);
  }
});

test('original scripts, directors, remakes and format filters work in the expanded library', () => {
  assert.equal(findTitles('君の名は', 'Anime')[0].title, 'Your Name');
  assert.equal(findTitles('वीर ज़ारा', 'Bollywood')[0].title, 'Veer-Zaara');
  assert.equal(findTitles('오징어 게임', 'K-drama', 'show')[0].title, 'Squid Game');
  assert.equal(findTitles('Casablanca 1942')[0].title, 'Casablanca');
  assert.ok(findTitles('Satoshi Kon', 'Anime').some(f => f.title === 'Perfect Blue'));
  assert.deepEqual(findTitles('the lion king', 'Hollywood', 'film').filter(f => f.title === 'The Lion King').map(f => f.year).sort(), [1994, 2019]);
  assert.deepEqual(findTitles('Squid Game', 'K-drama', 'film'), []);
});

test('punctuation, English aliases and category filters work together', () => {
  assert.equal(findTitles('  yJhD  ', 'Bollywood')[0].title, 'Yeh Jawaani Hai Deewani');
  assert.equal(findTitles('Howls MOVING', 'Anime')[0].title, 'Howl’s Moving Castle');
  assert.equal(findTitles('CLOY', 'Hollywood').length, 0);
});

test('a partial or outdated draft retains valid picks in their original slots', () => {
  assert.deepEqual(restoreLineup(null), newLineup());
  assert.deepEqual(restoreLineup({slots: [ids[0], 'gone', ids[0], ids[3], ids[4]], stage: 'review'}), {
    slots: [ids[0], null, null, ids[3], ids[4]], stage: 'favourites',
  });
  assert.deepEqual(restoreLineup({slots: ids, stage: 'review'}), {slots: ids, stage: 'review'});
});

test('a swap keeps the current pick valid and rejects duplicates across all five slots', () => {
  assert.equal(canPlace(ids, ids[0], 0), true);
  assert.equal(canPlace(ids, ids[0], 4), false);
  assert.equal(canPlace(ids, catalogue[7].id, 3), true);
  assert.equal(canPlace(ids, 'missing', 2), false);
  assert.equal(canPlace(ids, ids[0], -1), false);
});
