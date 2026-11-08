// Built from rank.ts (npm run build). The server and tests import this file.
const EFFORT = { easy: 0.9, moderate: 1.0, hard: 1.15 };

export function estimateHours({ miles, gain }) {
  return Math.round((miles / 3 + gain / 2000) * 10) / 10;
}

export function rankTrails(trails, favorites = new Set()) {
  return trails
    .map(trail => {
      const hours = estimateHours(trail);
      const bonus = favorites.has(trail.id) ? 1.5 : 0;
      const score = trail.rating * EFFORT[trail.difficulty] - hours * 0.05 + bonus;
      return { ...trail, hours, score: Number(score.toFixed(2)) };
    })
    .sort((a, b) => b.score - a.score);
}

export function groupByRegion(items) {
  const groups = new Map();
  for (const item of items) {
    const list = groups.get(item.region) ?? [];
    list.push(item);
    groups.set(item.region, list);
  }
  return groups;
}
