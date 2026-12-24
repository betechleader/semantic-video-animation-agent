import test from 'node:test';
import assert from 'node:assert/strict';
import {chapterNumber, graphicLayout, graphicMotion} from '../src/graphicMotion.ts';

test('chapter badges are based on the spoken ordinal, never on the order of clips', () => {
  for (const [title, number] of [
    ['第二个方法', '02'], ['第三個方法', '03'], ['第8步', '08'],
    ['第十点', '10'], ['第十三章', '13'], ['第二十一种方法', '21'],
    ['第零章', null], ['第一和第二', null], ['要点', null],
  ]) assert.equal(chapterNumber(title), number);
});

test('motion respects the original range and is independent of seek order', () => {
  const at = f => graphicMotion(f, 30, 1000, 3000, 2);
  assert.equal(at(29), null);
  assert.equal(at(90), null);
  assert.equal(at(30).opacity, 0);
  assert.equal(at(89).opacity, 0);
  const middle = at(60);
  assert.ok(at(33).items[0].reveal > 0);
  assert.equal(at(33).items[1].reveal, 0);
  assert.ok(at(37).items[0].focus > 0);
  assert.ok(at(37).items[0].ink > at(37).items[1].ink);
  assert.deepEqual(at(60), middle);
});

test('even four items in a short scene can be read by halfway', () => {
  for (const fps of [10, 24, 30, 60]) {
    for (const ms of [300, 800, 3000]) {
      const mid = graphicMotion(Math.floor(fps * ms / 2000), fps, 0, ms, 4);
      assert.equal(mid.opacity, 1);
      assert.ok(mid.items.every(i => i.reveal === 1));
    }
  }
});

test('long items shrink to fit portrait, landscape and square safe areas', () => {
  for (const [w,h] of [[540,960], [960,540], [540,540]]) {
    const short = graphicLayout(w,h,['两点','标题'],true);
    const long = graphicLayout(w,h,Array(4).fill('长'.repeat(24)),true);
    assert.equal(long.columns,2);
    assert.ok(long.panel <= w * .865);
    assert.ok(long.font > 0 && long.font < short.font);
    assert.ok(graphicLayout(w,h,['明确主题'],false).font > short.font);
  }
});

test('flow arrows follow a single direction with room between steps', () => {
  const steps = ['明确主题', '整理素材', '规划分镜', '导出视频'];
  assert.equal(graphicLayout(540,960,steps,false,true).columns, 1);
  assert.equal(graphicLayout(960,540,steps,false,true).columns, 4);
});
