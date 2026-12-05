import test from 'node:test';
import assert from 'node:assert/strict';
import { byId, catalogue } from '../src/catalogue.js';
import { criticNotes } from '../src/critic-notes.js';
import { restoreLineup } from '../src/lineup.js';
import { makeRoast } from '../src/roast.js';

const ids = ['Interstellar', 'Inception', '3 Idiots', 'Spirited Away', 'Your Name']
  .map(title => catalogue.find(film => film.title === title).id);

test('all titles can be the comfort rewatch and have distinct closing lines', () => {
  assert.equal(Object.keys(criticNotes).length, 120);
  assert.ok(Object.keys(criticNotes).every(id => byId.has(id)));
  const closers = new Set();
  for (const { id, title } of catalogue) {
    const others = catalogue.filter(film => film.id !== id).slice(0, 4);
    const roast = makeRoast([...others.map(film => film.id), id]);
    assert.equal(roast.comfort.title, title);
    assert.ok(roast.comfort.text.length > 20);
    assert.deepEqual([...roast.lead.titles, ...roast.doubleBill.titles].sort(), others.map(film => film.title).sort());
    closers.add(roast.comfort.text);
  }
  assert.equal(closers.size, catalogue.length);
});

test('time-bending films get a shared observation, regardless of favourite order', () => {
  const roast = makeRoast(ids);
  assert.equal(roast.headline, 'Calendar privileges revoked.');
  assert.deepEqual(roast.lead.titles, ['Inception', 'Interstellar']);
  assert.match(roast.lead.text, /dreams/);
  assert.match(roast.lead.text, /wormhole/);
  assert.deepEqual(makeRoast([...ids.slice(0, 4).reverse(), ids[4]]), roast);
});

test('changing only the rewatch preserves the double features and changes the closer', () => {
  const original = makeRoast(ids);
  const changed = makeRoast([...ids.slice(0, 4), catalogue.find(f => f.title === 'Queen of Tears').id]);
  assert.deepEqual(changed.lead, original.lead);
  assert.deepEqual(changed.doubleBill, original.doubleBill);
  assert.notEqual(changed.comfort.text, original.comfort.text);
});

test('only five valid distinct picks can reveal or restore a verdict', () => {
  for (const invalid of [null, [], ids.slice(1), [...ids.slice(0, 4), ,], [...ids.slice(0, 4), ids[0]], [...ids.slice(0, 4), 'removed-title']]) {
    assert.equal(makeRoast(invalid), null);
    assert.notEqual(restoreLineup({ slots: invalid, stage: 'verdict' }).stage, 'verdict');
  }
  assert.equal(restoreLineup({ slots: ids, stage: 'verdict' }).stage, 'verdict');
  assert.equal(restoreLineup({ slots: ids, stage: 'review' }).stage, 'review');
});

test('all catalogue notes contain a cue and themes used by at least one other title', () => {
  for (const note of Object.values(criticNotes)) {
    assert.ok(note.cue.length > 8);
    assert.equal(note.themes.length, 2);
    assert.ok(note.themes.every(theme => Object.values(criticNotes).some(other => other !== note && other.themes.includes(theme))));
  }
});

test('every new title can appear in a double feature as well as the rewatch slot', () => {
  for (const film of catalogue.filter(f => !criticNotes[f.id])) {
    const roast = makeRoast([film.id, ...ids.slice(1)]);
    const pair = [roast.lead, roast.doubleBill].find(p => p.titles.includes(film.title));
    assert.ok(pair.text.includes(String(film.director || film.year)), film.title);
    assert.doesNotMatch(pair.text, /undefined|null/);
  }
});
