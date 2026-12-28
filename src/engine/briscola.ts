import { DRAW } from './types';
import type { BriscolaEntry, Participant, ScoreMap } from './types';

export const BRISCOLA_DECK_POINTS = 120;

/** Vincitore dai punti carte: `null` se non sono completi, `DRAW` se i primi sono pari. */
export function briscolaWinnerFromPoints(points: ScoreMap, participants: Participant[]): string | null {
  const values = participants.map(({ id }) => points[id] ?? 0);
  if (values.reduce((total, value) => total + value, 0) !== BRISCOLA_DECK_POINTS) return null;
  const best = Math.max(...values);
  const winners = participants.filter((_, index) => values[index] === best);
  return winners.length === 1 ? winners[0].id : DRAW;
}

/** In due basta un numero: l'altro è quello che manca a 120. */
export function setBriscolaPoints(
  entry: BriscolaEntry,
  participants: Participant[],
  participantId: string,
  value: number | undefined,
): BriscolaEntry {
  const { [participantId]: _previous, ...others } = entry.points;
  let points: ScoreMap = value === undefined ? others : { ...others, [participantId]: value };
  if (participants.length === 2) {
    const other = participants.find(({ id }) => id !== participantId)!;
    if (value === undefined) points = {};
    else if (value <= BRISCOLA_DECK_POINTS) points[other.id] = BRISCOLA_DECK_POINTS - value;
  }
  return { ...entry, points, winnerId: briscolaWinnerFromPoints(points, participants) ?? entry.winnerId };
}

export function setBriscolaWinner(entry: BriscolaEntry, participants: Participant[], winnerId: string): BriscolaEntry {
  const fromPoints = briscolaWinnerFromPoints(entry.points, participants);
  const contradicted = fromPoints !== null && fromPoints !== winnerId;
  return { ...entry, winnerId, points: contradicted ? {} : entry.points };
}
