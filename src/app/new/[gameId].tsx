import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { createDraft, draftProblem, draftToMatch } from '@/components/setup/matchDraft';
import { PeopleSection } from '@/components/setup/PeopleSection';
import { CustomRulesSection, VariantsSection } from '@/components/setup/RulesSection';
import { TargetSection } from '@/components/setup/TargetSection';
import { TextField } from '@/components/setup/TextField';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Section } from '@/components/ui/Section';
import { GAME_THEME } from '@/constants/gameTheme';
import { useMatches } from '@/context/MatchesContext';
import { GAMES, isGameId } from '@/engine/games';
import type { GameRules } from '@/engine/games';
import type { MatchSettings } from '@/engine/types';
import { getRecentNames } from '@/utils/recentNames';

export default function NewMatchScreen() {
  const { gameId } = useLocalSearchParams<{ gameId: string }>();
  if (!isGameId(gameId)) return <Redirect href="/" />;
  return <NewMatchForm rules={GAMES[gameId]} />;
}

function NewMatchForm({ rules }: { rules: GameRules }) {
  const { matches, startMatch } = useMatches();
  const [draft, setDraft] = useState(() => createDraft(rules));
  const theme = GAME_THEME[rules.id];
  const isCustom = rules.id === 'custom';
  const problem = draftProblem(draft);

  const changeSettings = (change: Partial<MatchSettings>) =>
    setDraft((current) => ({ ...current, settings: { ...current.settings, ...change } }));

  const start = () => {
    const match = startMatch(draftToMatch(draft, rules));
    router.replace({ pathname: '/match/[id]', params: { id: match.id } });
  };

  return (
    <Screen
      header={<ScreenHeader title={rules.name} subtitle={rules.tagline} />}
      footer={
        <>
          {problem && (
            <AppText variant="caption" tone="danger" className="text-center">
              {problem}
            </AppText>
          )}
          <Button label="Inizia la partita" onPress={start} disabled={problem !== null} />
        </>
      }>
      {isCustom && (
        <Section title="Nome del gioco">
          <Card className="px-4 py-1">
            <TextField
              accessibilityLabel="Nome del gioco"
              value={draft.title}
              placeholder="Es. Ramino, Uno, Machiavelli"
              onChangeText={(title) => setDraft((current) => ({ ...current, title }))}
            />
          </Card>
        </Section>
      )}
      <PeopleSection
        rules={rules}
        theme={theme}
        draft={draft}
        setDraft={setDraft}
        recentNames={getRecentNames(matches, draft.kind)}
      />
      {isCustom && <CustomRulesSection theme={theme} settings={draft.settings} onChange={changeSettings} />}
      <TargetSection rules={rules} theme={theme} settings={draft.settings} onChange={changeSettings} />
      <VariantsSection rules={rules} theme={theme} settings={draft.settings} onChange={changeSettings} />
    </Screen>
  );
}
