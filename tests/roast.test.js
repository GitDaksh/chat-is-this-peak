import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue } from '../src/catalogue.js';
import { makeRoast } from '../src/roast.js';

const id = title => catalogue.find(film => film.title === title).id;
const ids = ['Interstellar', 'Inception', '3 Idiots', 'Spirited Away', 'Your Name'].map(id);

function shortVerdict(roast) {
  assert.deepEqual(Object.keys(roast).sort(), ['headline', 'punchline']);
  assert.ok(roast.headline.length && roast.headline.length <= 40, roast.headline);
  assert.ok(roast.punchline.length && roast.punchline.length <= 140, roast.punchline);
  assert.doesNotMatch(roast.punchline, /undefined|null/);
}

test('every catalogue title gets a short solo roast', () => {
  for (const { id } of catalogue) shortVerdict(makeRoast([id]));
  assert.match(makeRoast([id('Inception')]).punchline, /spinning top/);
  assert.match(makeRoast([id('Interstellar')]).punchline, /Hans Zimmer/);
});

test('one through five picks work, independent of their order', () => {
  for (let n = 1; n <= 5; n++) {
    const picks = ids.slice(0, n);
    shortVerdict(makeRoast(picks));
    assert.deepEqual(makeRoast(picks), makeRoast([...picks].reverse()));
  }
});

test('all picks can influence the pattern, including later titles', () => {
  const pair = [id('Inception'), id('Interstellar')];
  assert.match(makeRoast(pair).punchline, /Christopher Nolan/);
  const romances = ['Queen of Tears', 'Crash Landing on You', 'Jab We Met'].map(id);
  assert.equal(makeRoast([...pair, ...romances]).headline, 'Delusion, party of one.');
  shortVerdict(makeRoast([id('The Dark Knight'), id('Jab We Met')]));
});

test('empty, oversized, unknown, sparse and duplicate submissions are rejected', () => {
  for (const invalid of [null, [], [...ids, id('Friends')], Array(2), ['gone'], [ids[0], ids[0]]]) {
    assert.equal(makeRoast(invalid), null);
  }
});

test('an exact double bill gets its own punchline in either order', () => {
  const pair = [id('Death Note'), id('Breaking Bad')];
  const roast = makeRoast(pair);
  shortVerdict(roast);
  assert.match(roast.punchline, /mechanical keyboard/);
  assert.deepEqual(makeRoast([...pair].reverse()), roast);
  assert.notDeepEqual(makeRoast([...pair, id('Friends')]), roast);
});
