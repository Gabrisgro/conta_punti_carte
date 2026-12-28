import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { changeKind, createPerson, defaultName } from './matchDraft';
import type { MatchDraft, PersonDraft } from './matchDraft';
import { PersonRow } from './PersonRow';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Choice } from '@/components/ui/Choice';
import { Section } from '@/components/ui/Section';
import { Segmented } from '@/components/ui/Segmented';
import type { GameTheme } from '@/constants/gameTheme';
import type { GameRules } from '@/engine/games';
import type { ParticipantKind } from '@/engine/types';

const KIND_OPTIONS: { value: ParticipantKind; label: string }[] = [
  { value: 'players', label: 'Giocatori' },
  { value: 'teams', label: 'Squadre' },
];

interface PeopleSectionProps {
  rules: GameRules;
  theme: GameTheme;
  draft: MatchDraft;
  setDraft: (draft: MatchDraft) => void;
  recentNames: string[];
}

export function PeopleSection({ rules, theme, draft, setDraft, recentNames }: PeopleSectionProps) {
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const { kind, people } = draft;
  const range = rules.counts[kind];
  const isTeam = kind === 'teams';
  const bothKinds = Boolean(rules.counts.players && rules.counts.teams);

  const setPeople = (next: PersonDraft[]) => setDraft({ ...draft, people: next });
  const changePerson = (key: string, change: Partial<PersonDraft>) =>
    setPeople(people.map((person) => (person.key === key ? { ...person, ...change } : person)));

  const used = new Set(people.map(({ name }) => name.trim().toLocaleLowerCase('it')));
  const suggestions = recentNames.filter((name) => !used.has(name.toLocaleLowerCase('it')));

  /** Il nome va nel campo attivo se è vuoto, altrimenti nel primo libero. */
  const applySuggestion = (name: string) => {
    const target = people.find(({ key, name: current }) => key === focusedKey && !current) ?? people.find((person) => !person.name);
    if (target) changePerson(target.key, { name });
  };
  const canSuggest = suggestions.length > 0 && people.some((person) => !person.name);

  return (
    <Section title={isTeam ? 'Squadre' : 'Giocatori'}>
      {bothKinds && (
        <Segmented options={KIND_OPTIONS} value={kind} onChange={(next) => setDraft(changeKind(draft, rules, next))} />
      )}
      <Card className="py-2">
        {people.map((person, index) => (
          <PersonRow
            key={person.key}
            index={index}
            person={person}
            placeholder={defaultName(kind, index)}
            isTeam={isTeam}
            theme={theme}
            onFocus={() => setFocusedKey(person.key)}
            onChange={(change) => changePerson(person.key, change)}
            onRemove={
              range && people.length > range.min
                ? () => setPeople(people.filter(({ key }) => key !== person.key))
                : undefined
            }
          />
        ))}
      </Card>
      {canSuggest && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" className="-mx-4">
          <View className="flex-row gap-2 px-4">
            {suggestions.map((name) => (
              <Choice key={name} label={name} selected={false} theme={theme} onPress={() => applySuggestion(name)} />
            ))}
          </View>
        </ScrollView>
      )}
      {range && people.length < range.max && (
        <Button
          variant="secondary"
          icon="plus"
          label={isTeam ? 'Aggiungi squadra' : 'Aggiungi giocatore'}
          onPress={() => setPeople([...people, createPerson()])}
        />
      )}
    </Section>
  );
}
