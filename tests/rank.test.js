import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimateHours, rankTrails, groupByRegion } from '../src/rank.js';

const trails = [
  { id: 'a', name: 'Easy Loop', region: 'Coast', miles: 3, gain: 0, difficulty: 'easy', rating: 4.5, tags: [] },
  { id: 'b', name: 'Big Climb', region: 'Sierra', miles: 9, gain: 4000, difficulty: 'hard', rating: 4.9, tags: [] },
  { id: 'c', name: 'Ridge Walk', region: 'Coast', miles: 6, gain: 1000, difficulty: 'moderate', rating: 4.7, tags: [] },
];

test('estimates hiking time with Naismith\'s rule', () => {
  assert.equal(estimateHours({ miles: 3, gain: 0 }), 1);
  assert.equal(estimateHours({ miles: 6, gain: 1000 }), 2.5);
});

test('ranks the best trail first', () => {
  const [first] = rankTrails(trails);
  assert.equal(first.id, 'b');
});

test('favorites move up the list', () => {
  const ranked = rankTrails(trails, new Set(['a']));
  assert.equal(ranked[0].id, 'a');
});

test('adds hours and a score to every trail', () => {
  for (const trail of rankTrails(trails)) {
    assert.ok(trail.hours > 0);
    assert.equal(typeof trail.score, 'number');
  }
});

test('groups trails by region', () => {
  const groups = groupByRegion(trails);
  assert.deepEqual([...groups.keys()], ['Coast', 'Sierra']);
  assert.equal(groups.get('Coast').length, 2);
});
