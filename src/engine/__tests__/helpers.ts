import { GAMES } from '../games';
import { addRound, createMatch } from '../matchMutations';
import type { GameId, Match, MatchSettings, ScoreMap } from '../types';

/** Partita con id leggibili: "A", "B", "C", ... */
export function matchOf(gameId: GameId, ids: string[], settings: Partial<MatchSettings> = {}): Match {
  const match = createMatch(
    { gameId, title: 'Test', kind: 'players', participants: [], settings: { ...GAMES[gameId].defaults, ...settings } },
    0,
  );
  return { ...match, participants: ids.map((id) => ({ id, name: id })) };
}

export function play(match: Match, ...rounds: ScoreMap[]): Match {
  return rounds.reduce((current, scores) => addRound(current, { kind: 'manual', points: scores }, scores, 0), match);
}
