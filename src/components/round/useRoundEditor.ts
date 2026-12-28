import { useState } from 'react';

import { createEntry, createGuidedEntry, scoreEntry } from '@/engine/entryScoring';
import { GAMES } from '@/engine/games';
import { participantsForRound } from '@/engine/standings';
import type { Match, RoundEntry } from '@/engine/types';

export type EntryMode = 'guided' | 'manual';

/** Stato della mano che si sta inserendo o modificando. */
export function useRoundEditor(match: Match, roundId?: string) {
  // Fissato all'apertura: salvando, la partita cambia mentre la schermata si chiude.
  const [index] = useState(() => {
    const found = match.rounds.findIndex((round) => round.id === roundId);
    return found === -1 ? match.rounds.length : found;
  });
  const [stored] = useState(() => match.rounds.find((round) => round.id === roundId)?.entry);
  const hasGuided = GAMES[match.gameId].guidedEntry !== 'manual';

  const [mode, setMode] = useState<EntryMode>(!hasGuided || stored?.kind === 'manual' ? 'manual' : 'guided');
  const [guided, setGuided] = useState<RoundEntry>(() =>
    stored && stored.kind !== 'manual' ? stored : createGuidedEntry(match.gameId),
  );
  const [manual, setManual] = useState<RoundEntry>(() => (stored?.kind === 'manual' ? stored : createEntry('manual')));

  const participants = participantsForRound(match, index);
  const entry = mode === 'guided' ? guided : manual;

  const changeMode = (next: EntryMode) => {
    if (next === mode) return;
    if (next === 'manual') {
      // Si riparte dai punti già calcolati, se ce ne sono.
      const { scores } = scoreEntry(guided, participants, match);
      if (Object.values(scores).some((value) => value !== 0)) setManual({ kind: 'manual', points: scores });
    }
    setMode(next);
  };

  return {
    number: index + 1,
    participants,
    entry,
    setEntry: mode === 'guided' ? setGuided : setManual,
    mode,
    changeMode,
    hasGuided,
    ...scoreEntry(entry, participants, match),
  };
}
