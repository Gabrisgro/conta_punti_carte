import { VARIANT } from './games';
import type { Match, MatchSettings, Participant, Round, ScoreMap } from './types';

export interface RoundSnapshot {
  roundId: string;
  /** Totali dopo questa mano. */
  totals: ScoreMap;
  /** Chi ha giocato la mano. */
  playedIds: string[];
  rejoinedIds: string[];
}

export interface Standing {
  participant: Participant;
  total: number;
  rank: number;
  eliminated: boolean;
}

export interface MatchState {
  history: RoundSnapshot[];
  standings: Standing[];
  activeIds: string[];
  finished: boolean;
  winnerIds: string[];
  /** Qualcuno ha raggiunto il limite ma i primi sono pari: serve un'altra mano. */
  tiebreak: boolean;
}

interface Tally {
  history: RoundSnapshot[];
  totals: ScoreMap;
  /** Indice della mano in cui ciascuno è stato eliminato. */
  eliminatedAt: Record<string, number>;
}

type MatchData = Pick<Match, 'participants' | 'settings' | 'rounds' | 'closedAt'>;

function tallyRounds(participants: Participant[], settings: MatchSettings, rounds: Round[]): Tally {
  const totals: ScoreMap = Object.fromEntries(participants.map(({ id }) => [id, 0]));
  const eliminatedAt: Record<string, number> = {};
  const { target } = settings;

  const history = rounds.map((round, index): RoundSnapshot => {
    const playedIds = participants.map(({ id }) => id).filter((id) => !(id in eliminatedAt));
    for (const id of playedIds) totals[id] += round.scores[id] ?? 0;

    let rejoinedIds: string[] = [];
    if (settings.elimination && target !== null) {
      const over = playedIds.filter((id) => totals[id] >= target);
      const under = playedIds.filter((id) => totals[id] < target);
      if (settings.variants.includes(VARIANT.rejoin) && under.length > 1) {
        const rejoinTotal = Math.max(...under.map((id) => totals[id]));
        for (const id of over) totals[id] = rejoinTotal;
        rejoinedIds = over;
      } else {
        for (const id of over) eliminatedAt[id] = index;
      }
    }
    return { roundId: round.id, totals: { ...totals }, playedIds, rejoinedIds };
  });

  return { history, totals, eliminatedAt };
}

function rankParticipants(participants: Participant[], settings: MatchSettings, tally: Tally): Standing[] {
  const direction = settings.winner === 'highest' ? -1 : 1;
  const survival = (id: string) => tally.eliminatedAt[id] ?? Infinity;
  const compare = (a: string, b: string) => {
    if (survival(a) !== survival(b)) return survival(a) > survival(b) ? -1 : 1;
    return direction * (tally.totals[a] - tally.totals[b]);
  };

  return participants
    .map((participant) => ({
      participant,
      total: tally.totals[participant.id],
      rank: 1 + participants.filter((other) => compare(other.id, participant.id) < 0).length,
      eliminated: participant.id in tally.eliminatedAt,
    }))
    .sort((a, b) => a.rank - b.rank);
}

/** Ricalcola da zero lo stato della partita: totali, eliminati, classifica e vincitori. */
export function evaluateMatch({ participants, settings, rounds, closedAt }: MatchData): MatchState {
  const tally = tallyRounds(participants, settings, rounds);
  const standings = rankParticipants(participants, settings, tally);
  const activeIds = standings.filter((entry) => !entry.eliminated).map((entry) => entry.participant.id);
  const leaderIds = standings.filter((entry) => entry.rank === 1).map((entry) => entry.participant.id);

  const { target, elimination } = settings;
  let finished = false;
  let tiebreak = false;
  if (target !== null && rounds.length > 0) {
    if (elimination) {
      finished = activeIds.length <= 1;
    } else if (standings.some((entry) => entry.total >= target)) {
      finished = leaderIds.length === 1;
      tiebreak = !finished;
    }
  }

  if (closedAt !== null) {
    finished = true;
    tiebreak = false;
  }
  return {
    history: tally.history,
    standings,
    activeIds,
    finished,
    winnerIds: finished ? leaderIds : [],
    tiebreak,
  };
}

/** Chi gioca la mano `roundIndex` (o la prossima, se non esiste ancora). */
export function participantsForRound(match: MatchData, roundIndex: number): Participant[] {
  const { eliminatedAt } = tallyRounds(match.participants, match.settings, match.rounds.slice(0, roundIndex));
  return match.participants.filter(({ id }) => !(id in eliminatedAt));
}
