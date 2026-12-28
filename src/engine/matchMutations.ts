import type { GameId, Match, MatchSettings, Participant, ParticipantKind, Round, RoundEntry, ScoreMap } from './types';
import { createId } from '@/utils/createId';

export interface NewMatch {
  gameId: GameId;
  title: string;
  kind: ParticipantKind;
  participants: Omit<Participant, 'id'>[];
  settings: MatchSettings;
}

export function createMatch(input: NewMatch, now: number): Match {
  return {
    ...input,
    id: createId(),
    participants: input.participants.map((participant) => ({ ...participant, id: createId() })),
    rounds: [],
    createdAt: now,
    updatedAt: now,
    closedAt: null,
  };
}

/** Nuova partita con gli stessi partecipanti e le stesse regole. */
export function createRematch(match: Match, now: number): Match {
  const { gameId, title, kind, settings } = match;
  const participants = match.participants.map(({ name, members }) => ({ name, members }));
  return createMatch({ gameId, title, kind, settings, participants }, now);
}

function withRounds(match: Match, rounds: Round[], now: number): Match {
  return { ...match, rounds, updatedAt: now };
}

export function addRound(match: Match, entry: RoundEntry, scores: ScoreMap, now: number): Match {
  return withRounds(match, [...match.rounds, { id: createId(), createdAt: now, entry, scores }], now);
}

export function updateRound(match: Match, roundId: string, entry: RoundEntry, scores: ScoreMap, now: number): Match {
  const rounds = match.rounds.map((round) => (round.id === roundId ? { ...round, entry, scores } : round));
  return withRounds(match, rounds, now);
}

export function removeRound(match: Match, roundId: string, now: number): Match {
  return withRounds(match, match.rounds.filter((round) => round.id !== roundId), now);
}

export function closeMatch(match: Match, now: number): Match {
  return { ...match, closedAt: now, updatedAt: now };
}

export function reopenMatch(match: Match, now: number): Match {
  return { ...match, closedAt: null, updatedAt: now };
}
