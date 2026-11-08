/**
 * Ranks trails for the home page: the best-rated hikes first,
 * nudged by how much effort each one asks for.
 */
export type Difficulty = 'easy' | 'moderate' | 'hard';

export interface Trail {
  id: string;
  name: string;
  region: string;
  miles: number;
  gain: number;        // elevation gain in feet
  difficulty: Difficulty;
  rating: number;      // 1 to 5 stars
  tags: string[];
}

export interface RankedTrail extends Trail {
  score: number;
  hours: number;
}

const EFFORT: Record<Difficulty, number> = { easy: 0.9, moderate: 1.0, hard: 1.15 };

/** Naismith's rule: 3 mph on the flat, plus an hour per 2,000 ft of climb. */
export function estimateHours({ miles, gain }: Pick<Trail, 'miles' | 'gain'>): number {
  return Math.round((miles / 3 + gain / 2000) * 10) / 10;
}

// * Best-rated trails first, then the shorter hikes.
// ! Trails rated below 3 stars never reach the home page.
// ? Should a rainy forecast lower the score?
// TODO: rank by distance from the hiker
export function rankTrails(trails: Trail[], favorites = new Set<string>()): RankedTrail[] {
  return trails
    .map(trail => {
      const hours = estimateHours(trail);
      const bonus = favorites.has(trail.id) ? 1.5 : 0;
      const score = trail.rating * EFFORT[trail.difficulty] - hours * 0.05 + bonus;
      return { ...trail, hours, score: Number(score.toFixed(2)) };
    })
    .sort((a, b) => b.score - a.score);
}

export function groupByRegion<T extends Pick<Trail, 'region'>>(items: T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const list = groups.get(item.region) ?? [];
    list.push(item);
    groups.set(item.region, list);
  }
  return groups;
}
