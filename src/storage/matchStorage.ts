import AsyncStorage from '@react-native-async-storage/async-storage';

import { isGameId } from '@/engine/games';
import type { Match } from '@/engine/types';

const MATCHES_KEY = 'conta-punti/matches/v1';
/** Copia dei dati che non siamo riusciti a leggere, per non perderli. */
const UNREADABLE_KEY = 'conta-punti/matches/unreadable';

function isMatch(value: unknown): value is Match {
  if (typeof value !== 'object' || value === null) return false;
  const match = value as Partial<Match>;
  return (
    typeof match.id === 'string' &&
    isGameId(match.gameId) &&
    Array.isArray(match.participants) &&
    Array.isArray(match.rounds) &&
    typeof match.settings === 'object' &&
    match.settings !== null &&
    Array.isArray(match.settings.variants)
  );
}

export function parseMatches(raw: string): { matches: Match[]; damaged: boolean } {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { matches: [], damaged: true };
    const matches = parsed.filter(isMatch);
    return { matches, damaged: matches.length !== parsed.length };
  } catch {
    return { matches: [], damaged: true };
  }
}

export async function loadMatches(): Promise<Match[]> {
  const raw = await AsyncStorage.getItem(MATCHES_KEY);
  if (raw === null) return [];
  const { matches, damaged } = parseMatches(raw);
  if (damaged) await AsyncStorage.setItem(UNREADABLE_KEY, raw);
  return matches;
}

let lastWrite: Promise<void> = Promise.resolve();

/** Scritture in fila: l'ultima versione è sempre quella che resta. */
export function saveMatches(matches: Match[]): Promise<void> {
  const write = lastWrite.catch(() => undefined).then(() => AsyncStorage.setItem(MATCHES_KEY, JSON.stringify(matches)));
  lastWrite = write;
  return write;
}
