import { BRISCOLA_DECK_POINTS } from './briscola';
import { getFields, scoreFields } from './fields';
import { GAMES } from './games';
import type {
  BriscolaEntry,
  ChiamataEntry,
  EntryKind,
  Match,
  Participant,
  RoundEntry,
  Scala40Entry,
  ScoreMap,
} from './types';

const CALLER_SHARE = 2;
const SOLO_CALLER_SHARE = 4;

export interface ScoredEntry {
  scores: ScoreMap;
  /** Cosa manca per poter salvare, `null` se la mano è completa. */
  problem: string | null;
}

type EntryContext = Pick<Match, 'gameId' | 'settings'>;

function mapScores(participants: Participant[], score: (id: string) => number): ScoreMap {
  return Object.fromEntries(participants.map(({ id }) => [id, score(id)]));
}

export function createEntry(kind: EntryKind): RoundEntry {
  switch (kind) {
    case 'manual':
      return { kind, points: {} };
    case 'fields':
      return { kind, values: {} };
    case 'briscola':
      return { kind, winnerId: null, points: {} };
    case 'chiamata':
      return { kind, callerId: null, partnerId: null, won: null, bid: 1, capot: false };
    case 'scala40':
      return { kind, closerId: null, doubled: false, points: {} };
  }
}

export function createGuidedEntry(gameId: Match['gameId']): RoundEntry {
  return createEntry(GAMES[gameId].guidedEntry);
}

function scoreBriscola(entry: BriscolaEntry, participants: Participant[]): ScoredEntry {
  const scores = mapScores(participants, (id) => (id === entry.winnerId ? 1 : 0));
  const given = participants.map(({ id }) => entry.points[id]).filter((value) => value !== undefined);
  const sum = given.reduce((total, value) => total + value, 0);

  if (given.length > 0 && (given.length < participants.length || sum !== BRISCOLA_DECK_POINTS)) {
    return { scores, problem: `I punti carte devono fare ${BRISCOLA_DECK_POINTS} (ora ${sum})` };
  }
  return { scores, problem: entry.winnerId === null ? 'Scegli chi ha vinto la mano' : null };
}

function scoreChiamata(entry: ChiamataEntry, participants: Participant[]): ScoredEntry {
  const { callerId, partnerId, won } = entry;
  if (!callerId) return { scores: mapScores(participants, () => 0), problem: 'Scegli chi ha chiamato' };
  if (!partnerId) return { scores: mapScores(participants, () => 0), problem: 'Scegli il socio' };
  if (won === null) return { scores: mapScores(participants, () => 0), problem: "Indica com'è finita" };

  const solo = callerId === partnerId;
  const unit = (won ? 1 : -1) * entry.bid * (entry.capot ? 2 : 1);
  const scores = mapScores(participants, (id) => {
    if (id === callerId) return unit * (solo ? SOLO_CALLER_SHARE : CALLER_SHARE);
    return id === partnerId ? unit : -unit;
  });
  return { scores, problem: null };
}

function scoreScala40(entry: Scala40Entry, participants: Participant[]): ScoredEntry {
  const factor = entry.doubled ? 2 : 1;
  const scores = mapScores(participants, (id) =>
    id === entry.closerId ? 0 : (entry.points[id] ?? 0) * factor,
  );
  if (!entry.closerId) return { scores, problem: 'Scegli chi ha chiuso' };
  const missing = participants.find(({ id }) => id !== entry.closerId && entry.points[id] === undefined);
  return { scores, problem: missing ? `Mancano i punti di ${missing.name}` : null };
}

/** Calcola i punti di una mano a partire da come è stata inserita. */
export function scoreEntry(entry: RoundEntry, participants: Participant[], match: EntryContext): ScoredEntry {
  switch (entry.kind) {
    case 'manual': {
      const empty = Object.keys(entry.points).length === 0;
      return {
        scores: mapScores(participants, (id) => entry.points[id] ?? 0),
        problem: empty ? 'Inserisci i punti della mano' : null,
      };
    }
    case 'fields': {
      const scores = scoreFields(getFields(match.gameId, match.settings.variants), entry.values, participants);
      const empty = Object.values(entry.values).every((byId) => Object.values(byId).every((value) => !value));
      return { scores, problem: empty ? 'Inserisci almeno una voce' : null };
    }
    case 'briscola':
      return scoreBriscola(entry, participants);
    case 'chiamata':
      return scoreChiamata(entry, participants);
    case 'scala40':
      return scoreScala40(entry, participants);
  }
}
