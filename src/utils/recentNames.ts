import type { Match, ParticipantKind } from '@/engine/types';

const MAX_SUGGESTIONS = 12;

/** Nomi già usati, dal più recente, senza doppioni. `matches` è già in ordine di creazione. */
export function getRecentNames(matches: Match[], kind: ParticipantKind): string[] {
  const seen = new Map<string, string>();
  for (const match of matches) {
    if (match.kind !== kind) continue;
    for (const { name } of match.participants) {
      const key = name.toLocaleLowerCase('it');
      if (!seen.has(key)) seen.set(key, name);
    }
  }
  return [...seen.values()].slice(0, MAX_SUGGESTIONS);
}
