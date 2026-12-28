import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { createMatch } from '@/engine/matchMutations';
import type { NewMatch } from '@/engine/matchMutations';
import type { Match } from '@/engine/types';
import { loadMatches, saveMatches } from '@/storage/matchStorage';

type StorageProblem = 'load' | 'save' | null;

interface MatchesValue {
  matches: Match[];
  loaded: boolean;
  problem: StorageProblem;
  startMatch: (input: NewMatch) => Match;
  addMatch: (match: Match) => void;
  updateMatch: (id: string, change: (match: Match) => Match) => void;
  deleteMatch: (id: string) => void;
}

const MatchesContext = createContext<MatchesValue | null>(null);

export function MatchesProvider({ children }: { children: ReactNode }) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [problem, setProblem] = useState<StorageProblem>(null);
  const persisted = useRef<Match[] | null>(null);

  useEffect(() => {
    loadMatches()
      .then((stored) => {
        persisted.current = stored;
        setMatches(stored);
      })
      .catch(() => setProblem('load'))
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    // Se la lettura è fallita non si scrive: si rischia di cancellare lo storico.
    if (!loaded || problem === 'load' || persisted.current === matches) return;
    persisted.current = matches;
    saveMatches(matches).then(
      () => setProblem(null),
      () => setProblem('save'),
    );
  }, [matches, loaded, problem]);

  const addMatch = useCallback((match: Match) => setMatches((current) => [match, ...current]), []);

  const startMatch = useCallback(
    (input: NewMatch) => {
      const match = createMatch(input, Date.now());
      addMatch(match);
      return match;
    },
    [addMatch],
  );

  const updateMatch = useCallback((id: string, change: (match: Match) => Match) => {
    setMatches((current) => current.map((match) => (match.id === id ? change(match) : match)));
  }, []);

  const deleteMatch = useCallback((id: string) => {
    setMatches((current) => current.filter((match) => match.id !== id));
  }, []);

  const value = useMemo(
    () => ({ matches, loaded, problem, startMatch, addMatch, updateMatch, deleteMatch }),
    [matches, loaded, problem, startMatch, addMatch, updateMatch, deleteMatch],
  );

  return <MatchesContext value={value}>{children}</MatchesContext>;
}

export function useMatches(): MatchesValue {
  const value = use(MatchesContext);
  if (!value) throw new Error('useMatches va usato dentro MatchesProvider');
  return value;
}

export function useMatch(id: string): Match | undefined {
  return useMatches().matches.find((match) => match.id === id);
}
