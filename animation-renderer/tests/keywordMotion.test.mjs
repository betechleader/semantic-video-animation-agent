import assert from 'node:assert/strict';
import test from 'node:test';
import {keywordMotion} from '../src/keywordMotion.ts';

test('frame boundaries match the existing start-inclusive, end-exclusive plan', () => {
  const at = (frame) => keywordMotion(frame, 30, 53780, 54460);
  assert.equal(at(1612), null);
  assert.equal(at(1613).opacity, 0);
  assert.equal(at(1623).opacity, 1);
  assert.equal(at(1633).opacity, 0);
  assert.equal(at(1634), null);
});

test('long labels settle before the stroke finishes and short labels settle together', () => {
  const long = keywordMotion(9, 30, 0, 2000);
  assert.equal(long.offset, 0);
  assert.ok(long.ink > 0 && long.ink < 1);
  const short = keywordMotion(2, 30, 0, 680);
  assert.ok(short.opacity > 0 && short.opacity < 1);
  assert.equal(short.ink, short.opacity);
  assert.ok(short.offset < keywordMotion(2, 30, 0, 2000).offset);
});

test('at least half of each cue is fully readable across frame rates', () => {
  for (const fps of [24, 25, 29.97, 30, 60]) {
    for (const ms of [300, 680, 799, 800, 900, 2000, 5000]) {
      const count = Math.round(ms * fps / 1000);
      const frames = Array.from({length: count}, (_, i) => keywordMotion(i, fps, 0, ms));
      const still = frames.filter(f => f.opacity === 1 && f.offset === 0 && f.ink === 1);
      assert.ok(still.length >= count / 2, `${fps} fps, ${ms} ms`);
      assert.equal(frames[0].opacity, 0);
      assert.equal(frames.at(-1).opacity, 0);
      for (const [i, state] of frames.entries()) {
        assert.ok(state.opacity >= 0 && state.opacity <= 1);
        assert.ok(state.ink >= 0 && state.ink <= 1);
        if (i > 0) {
          assert.ok(state.ink >= frames[i - 1].ink);
          assert.ok(state.offset <= frames[i - 1].offset);
        }
      }
    }
  }
});

test('very low frame rates still get a readable title', () => {
  assert.deepEqual(keywordMotion(0, 4, 0, 300), {opacity: 1, offset: 0, ink: 1});
});
