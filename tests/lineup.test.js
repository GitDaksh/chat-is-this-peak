import test from 'node:test';
import assert from 'node:assert/strict';
import { byId, catalogue, categories, findTitles } from '../src/catalogue.js';
import { canPlace, newLineup, restoreLineup } from '../src/lineup.js';

const ids = catalogue.slice(0, 5).map(film => film.id);

test('all 120 catalogue entries have distinct IDs and every category has 30 titles', () => {
  assert.equal(catalogue.length, 120);
  assert.equal(byId.size, 120);
  for (const category of categories) assert.equal(findTitles('', category).length, 30);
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
