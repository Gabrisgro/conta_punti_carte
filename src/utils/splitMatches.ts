import { evaluateMatch } from '@/engine/standings';
import type { Match } from '@/engine/types';

/** Divide le partite in corso da quelle finite, ciascuna dall'ultima toccata. */
export function splitMatches(matches: Match[]): { active: Match[]; finished: Match[] } {
  const sorted = [...matches].sort((a, b) => b.updatedAt - a.updatedAt);
  const finishedIds = new Set(sorted.filter((match) => evaluateMatch(match).finished).map(({ id }) => id));
  return {
    active: sorted.filter(({ id }) => !finishedIds.has(id)),
    finished: sorted.filter(({ id }) => finishedIds.has(id)),
  };
}
