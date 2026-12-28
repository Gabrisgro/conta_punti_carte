import type { GameRules } from '@/engine/games';
import type { NewMatch } from '@/engine/matchMutations';
import type { MatchSettings, ParticipantKind } from '@/engine/types';
import { createId } from '@/utils/createId';

export interface PersonDraft {
  key: string;
  name: string;
  members: string;
}

export interface MatchDraft {
  title: string;
  kind: ParticipantKind;
  people: PersonDraft[];
  settings: MatchSettings;
}

const TEAM_NAMES = ['Noi', 'Loro'];

export function defaultName(kind: ParticipantKind, index: number): string {
  if (kind === 'players') return `Giocatore ${index + 1}`;
  return TEAM_NAMES[index] ?? `Squadra ${index + 1}`;
}

export function createPerson(): PersonDraft {
  return { key: createId(), name: '', members: '' };
}

function createPeople(rules: GameRules, kind: ParticipantKind): PersonDraft[] {
  return Array.from({ length: rules.counts[kind]?.initial ?? 0 }, createPerson);
}

export function createDraft(rules: GameRules): MatchDraft {
  const kind: ParticipantKind = rules.counts.players ? 'players' : 'teams';
  return { title: '', kind, people: createPeople(rules, kind), settings: rules.defaults };
}

export function changeKind(draft: MatchDraft, rules: GameRules, kind: ParticipantKind): MatchDraft {
  return kind === draft.kind ? draft : { ...draft, kind, people: createPeople(rules, kind) };
}

export function finalNames(draft: MatchDraft): string[] {
  return draft.people.map((person, index) => person.name.trim() || defaultName(draft.kind, index));
}

/** Cosa impedisce di iniziare, `null` se è tutto a posto. */
export function draftProblem(draft: MatchDraft): string | null {
  const names = finalNames(draft).map((name) => name.toLocaleLowerCase('it'));
  if (new Set(names).size !== names.length) return 'Ci sono due nomi uguali';
  if (draft.settings.target !== null && draft.settings.target <= 0) return 'Scegli un limite maggiore di zero';
  return null;
}

export function draftToMatch(draft: MatchDraft, rules: GameRules): NewMatch {
  const names = finalNames(draft);
  const { settings } = draft;
  return {
    gameId: rules.id,
    title: draft.title.trim() || rules.name,
    kind: draft.kind,
    participants: draft.people.map((person, index) => ({
      name: names[index],
      ...(draft.kind === 'teams' && person.members.trim() ? { members: person.members.trim() } : {}),
    })),
    settings: { ...settings, elimination: settings.elimination && settings.target !== null },
  };
}
