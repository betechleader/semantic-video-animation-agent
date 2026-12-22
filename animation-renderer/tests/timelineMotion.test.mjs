import assert from 'node:assert/strict';
import test from 'node:test';
import {timelineMotion} from '../src/timelineMotion.ts';

test('the far label can appear first without exposing the near label early', () => {
  const at = frame => timelineMotion(frame, 30, 1780, 5340, [4720, 1780]);
  assert.equal(at(53), null);
  assert.ok(at(54).nodes[1].reveal > 0);
  assert.equal(at(141).nodes[0].reveal, 0);
  assert.ok(at(142).nodes[0].reveal > 0);
  assert.deepEqual(at(150).nodes.map(n => n.reveal), [1, 1]);
  assert.equal(at(150).opacity, 1);
  assert.ok(at(160).opacity < .01);
  assert.equal(at(161), null);
});

test('reversing speech order changes reveal times only', () => {
  const nearFirst = timelineMotion(15, 30, 0, 3000, [0, 1800]);
  const farFirst = timelineMotion(15, 30, 0, 3000, [1800, 0]);
  assert.deepEqual(nearFirst.nodes.map(n => n.reveal), [1, 0]);
  assert.equal(nearFirst.draw, farFirst.draw);
  assert.deepEqual(nearFirst.ticks, farFirst.ticks);
});

test('the travelling point leads the ticks and both labels have reading time', () => {
  for (const fps of [24, 25, 29.97, 30, 60]) {
    let previous = 0;
    let readable = 0;
    for (let frame = 0; frame < fps * 2; frame++) {
      const s = timelineMotion(frame, fps, 0, 2000, [1500, 0]);
      assert.ok(s.draw >= previous && s.draw <= 1);
      previous = s.draw;
      s.ticks.forEach((value, i) => {
        if (value > 0) assert.ok(s.draw > (i + 1) / 12);
      });
      if (s.opacity === 1 && s.nodes.every(n => n.reveal === 1)) readable++;
    }
    assert.ok(readable >= Math.floor(fps * .23));
    assert.equal(previous, 1);
  }
});
