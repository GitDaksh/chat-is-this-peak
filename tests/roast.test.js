import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogue } from '../src/catalogue.js';
import { picks } from '../src/picks.js';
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
  assert.match(makeRoast([...pair, ...romances]).headline, /last date|friends the evening off/);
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
  assert.match(roast.punchline, /ex’s messages/);
  assert.deepEqual(makeRoast([...pair].reverse()), roast);
  assert.notDeepEqual(makeRoast([...pair, id('Friends')]), roast);
});

test('the landing samples are the same jokes the picker gives for those titles', () => {
  for (const pick of picks) {
    assert.deepEqual(makeRoast([pick.id]), { headline: pick.headline, punchline: pick.roast });
  }
});

test('changing the second film changes what the critic calls out', () => {
  const rancho = id('3 Idiots');
  assert.match(makeRoast([rancho, id('Whiplash')]).punchline, /chair/);
  assert.match(makeRoast([rancho, id('Taare Zameen Par')]).punchline, /Ishaan/);
});

test('a specific habit needs a majority and an exact trio takes precedence', () => {
  const demanding = ['Whiplash', 'Black Swan', 'The Bear'].map(id);
  const others = ['Friends', 'Jab We Met', 'My Neighbor Totoro'].map(id);
  const group = makeRoast([...demanding, ...others.slice(0, 2)]);
  assert.match(group.punchline, /please revise/);
  assert.deepEqual(makeRoast([...demanding, ...others.slice(0, 2)].reverse()), group);
  assert.notDeepEqual(makeRoast([...demanding.slice(0, 2), ...others]), group);
  const pair = ['Mean Girls', 'Death Note'].map(id);
  assert.match(makeRoast(pair).punchline, /Burn Book/);
  assert.match(makeRoast([...pair, id('The Social Network')]).punchline, /copies/);
});
