import assert from 'node:assert/strict';
import test from 'node:test';
import {cutawayMotion} from '../src/cutawayMotion.ts';

for (const fps of [24, 30, 60]) {
  test(`user footage fades at both ends and stays fully framed at ${fps} fps`, () => {
    for (const duration of [fps / 2, fps * 3]) {
      const frames = Array.from({length: duration}, (_, i) => cutawayMotion(i, duration, fps));
      assert.equal(frames[0].opacity, 0);
      assert.equal(frames.at(-1).opacity, 0);
      assert.equal(frames[Math.floor(duration / 2)].opacity, 1);
      assert.ok(frames[1].opacity > 0 && frames[1].opacity < 1);
      assert.ok(frames.every(f => f.scale <= 1 && f.backgroundScale >= 1));
      assert.ok(frames[0].scale < frames.at(-1).scale);
    }
  });
}
