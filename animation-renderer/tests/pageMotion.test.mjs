import test from 'node:test';
import assert from 'node:assert/strict';
import {pageMotion, pageLines, fitPageType} from '../src/pageMotion.ts';

test('the sheet hides the source completely while type is held, then clears it', () => {
  for (const fps of [24, 30, 60]) {
    for (const duration of [900, 1300, 4000]) {
      const length = Math.round(duration * fps / 1000);
      const at = local => pageMotion(local + fps, fps, 1000, 1000 + duration);
      assert.equal(at(-1), null);
      assert.equal(at(length), null);
      assert.equal(at(0).enter, 0);
      assert.equal(at(length - 1).exit, 1);
      const held = at(Math.floor(length / 2));
      assert.equal(held.enter, 1);
      assert.equal(held.exit, 0);
      assert.equal(held.step(1), 1);
      assert.ok(at(3).step(0) >= at(3).step(1));
      for (let i = 0; i < length; i++) {
        const m = at(i);
        assert.ok(m.exit <= m.enter);
        assert.ok(m.step(.4) >= 0 && m.step(.4) <= 1);
      }
    }
  }
});

test('portrait headlines retain all copy, Latin words and numeric strings', () => {
  assert.deepEqual(pageLines('拉好拉链',true), ['拉好','拉链']);
  assert.deepEqual(pageLines('明确剪辑目标',true), ['明确','剪辑目标']);
  for (const text of ['准备工作', '全片动画风格', '模型 Qwen 2.5', '增长 38%', '选好方向再决定配色']) {
    assert.equal(pageLines(text,true).join(''),text);
    assert.deepEqual(pageLines(text,false),[text]);
  }
});

test('page type scales down for a multi-line quote and scene remains deterministic', () => {
  const size = text => fitPageType(text, 440, 240, 180);
  assert.ok(size('拉链') > size('字'.repeat(48)));
  const first = pageMotion(41,30,1000,2300);
  pageMotion(55,30,1000,2300);
  assert.equal(pageMotion(41,30,1000,2300).step(.1), first.step(.1));
});
