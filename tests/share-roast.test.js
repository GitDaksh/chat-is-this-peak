import assert from 'node:assert/strict';
import test from 'node:test';
import { setupRoastSharing } from '../src/share-roast.js';

function controls(render) {
  let click;
  const button = { addEventListener: (_, fn) => { click = fn; } };
  const message = { textContent: '' };
  return { button, message, click: () => click(), ...setupRoastSharing(button, message, render) };
}

test('the current verdict shares a pre-rendered file synchronously on tap', async t => {
  const old = Promise.withResolvers();
  const current = Promise.withResolvers();
  const ui = controls(label => label === 'old' ? old.promise : current.promise);
  const oldRender = ui.prepareShareCard('old', []);
  ui.clearShareCard();
  const newRender = ui.prepareShareCard('new', []);
  current.resolve(new Blob(['new'], { type: 'image/png' }));
  await newRender;
  old.resolve(new Blob(['old'], { type: 'image/png' }));
  await oldRender;
  let payload;
  t.mock.getter(globalThis, 'navigator', () => ({
    canShare: () => true,
    share: data => { payload = data; },
  }));
  const done = ui.click();
  assert.equal(payload.files[0].name, 'miso-verdict.png');
  assert.equal(payload.files[0].type, 'image/png');
  assert.equal(await payload.files[0].text(), 'new');
  await done;
  assert.equal(ui.button.disabled, false);
});

test('a cancelled sheet stays quiet and a rejected sheet offers a download', async t => {
  const ui = controls(() => new Blob(['png'], { type: 'image/png' }));
  await ui.prepareShareCard({}, []);
  let reason = 'AbortError';
  t.mock.getter(globalThis, 'navigator', () => ({
    canShare: () => true,
    share: () => Promise.reject(new DOMException('', reason)),
  }));
  await ui.click();
  assert.equal(ui.button.textContent, 'Share my roast');
  assert.equal(ui.message.textContent, '');
  reason = 'NotAllowedError';
  await ui.click();
  assert.equal(ui.button.textContent, 'Download PNG');
  assert.equal(ui.button.disabled, false);
});

test('a failed export can be retried with the same verdict', async () => {
  let attempts = 0;
  const ui = controls(() => {
    if (++attempts === 1) throw Error('PNG encoder unavailable');
    return new Blob(['png'], { type: 'image/png' });
  });
  await ui.prepareShareCard({}, []);
  assert.equal(ui.button.textContent, 'Retry share card');
  await ui.click();
  assert.equal(attempts, 2);
  assert.equal(ui.button.textContent, 'Share my roast');
  assert.equal(ui.message.textContent, '');
});
