import assert from 'node:assert/strict';
import { test } from 'node:test';
import { startFireworks } from '../src/scripts/fireworks.ts';

test('mobile fireworks stop between bursts and restart on taps and commands', () => {
  let nextFrame;
  let draws = 0;
  let removed = false;
  const context = {
    clearRect() { draws++; },
    setTransform() {}, beginPath() {}, moveTo() {}, lineTo() {},
    stroke() {}, arc() {}, fill() {}, fillRect() {},
  };
  const canvas = { style: {}, getContext: () => context, setAttribute() {}, remove() { removed = true; } };
  const window = Object.assign(new EventTarget(), { innerWidth: 390, innerHeight: 844, devicePixelRatio: 3 });
  Object.assign(globalThis, {
    window,
    document: { createElement: () => canvas, body: { append() {} } },
    Element: class {},
    matchMedia: (query) => ({ matches: query.includes('max-width') }),
    requestAnimationFrame(callback) {
      assert.equal(nextFrame, undefined);
      nextFrame = callback;
      return 1;
    },
    cancelAnimationFrame() { nextFrame = undefined; },
  });

  function finishBurst() {
    let now = performance.now();
    for (let i = 0; nextFrame && i < 360; i++) {
      const render = nextFrame;
      nextFrame = undefined;
      render(now += 1000 / 60);
    }
    assert.equal(nextFrame, undefined);
  }

  const stop = startFireworks();
  assert.equal(canvas.width, 390);
  finishBurst();
  assert.ok(draws > 0 && draws <= 135);
  assert.equal(canvas.style.visibility, 'hidden');

  window.dispatchEvent(new Event('pointerdown'));
  assert.equal(nextFrame, undefined);
  window.dispatchEvent(Object.assign(new Event('click'), { button: 0, clientX: 200, clientY: 180 }));
  assert.ok(nextFrame);
  assert.equal(canvas.style.visibility, '');
  finishBurst();

  window.dispatchEvent(new Event('aditya:launch-fireworks'));
  assert.ok(nextFrame);
  stop();
  assert.equal(nextFrame, undefined);
  assert.ok(removed);
  window.dispatchEvent(new Event('aditya:launch-fireworks'));
  assert.equal(nextFrame, undefined);
});
