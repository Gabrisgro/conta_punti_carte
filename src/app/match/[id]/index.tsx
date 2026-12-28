import { useKeepAwake } from 'expo-keep-awake';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { MatchMenu } from '@/components/match/MatchMenu';
import { ResultBanner } from '@/components/match/ResultBanner';
import { RoundsTable } from '@/components/match/RoundsTable';
import { ScoreBoard } from '@/components/match/ScoreBoard';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Section } from '@/components/ui/Section';
import { useMatch, useMatches } from '@/context/MatchesContext';
import { GAMES } from '@/engine/games';
import { closeMatch, createRematch, reopenMatch } from '@/engine/matchMutations';
import { evaluateMatch } from '@/engine/standings';
import type { Match } from '@/engine/types';
import { describeSettings } from '@/utils/format';

export default function MatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const match = useMatch(id);
  if (!match) return <Redirect href="/" />;
  return <MatchView match={match} />;
}

function MatchView({ match }: { match: Match }) {
  // Il telefono resta sul tavolo: lo schermo non deve spegnersi.
  useKeepAwake();
  const { addMatch, updateMatch, deleteMatch } = useMatches();
  const [menuOpen, setMenuOpen] = useState(false);
  const state = evaluateMatch(match);
  const hasRounds = match.rounds.length > 0;

  const openRound = (roundId?: string) =>
    router.push({ pathname: '/match/[id]/round', params: roundId ? { id: match.id, roundId } : { id: match.id } });

  const playAgain = () => {
    const rematch = createRematch(match, Date.now());
    addMatch(rematch);
    router.replace({ pathname: '/match/[id]', params: { id: rematch.id } });
  };

  return (
    <Screen
      header={
        <ScreenHeader
          title={match.title}
          subtitle={describeSettings(match.settings, GAMES[match.gameId].targetUnit)}
          right={<IconButton icon="dots-horizontal" label="Altre azioni" onPress={() => setMenuOpen(true)} />}
        />
      }
      footer={
        state.finished ? (
          <>
            <Button label="Rivincita" icon="restart" onPress={playAgain} />
            {match.closedAt !== null && (
              <Button
                label="Riapri la partita"
                variant="secondary"
                onPress={() => updateMatch(match.id, (current) => reopenMatch(current, Date.now()))}
              />
            )}
          </>
        ) : (
          <Button label={`Segna la mano ${match.rounds.length + 1}`} icon="plus" onPress={() => openRound()} />
        )
      }>
      {state.finished && <ResultBanner match={match} state={state} />}
      <ScoreBoard match={match} state={state} />
      {state.tiebreak && (
        <AppText variant="strong" className="text-center">
          Parità al limite: si gioca un&apos;altra mano
        </AppText>
      )}
      {hasRounds && (
        <Section title="Mani giocate" hint="Tocca una mano per correggerla">
          <RoundsTable match={match} state={state} onOpenRound={openRound} />
        </Section>
      )}
      <MatchMenu
        visible={menuOpen}
        onClose={() => setMenuOpen(false)}
        onFinish={
          hasRounds && !state.finished
            ? () => updateMatch(match.id, (current) => closeMatch(current, Date.now()))
            : undefined
        }
        onDelete={() => {
          setMenuOpen(false);
          router.dismissTo('/');
          deleteMatch(match.id);
        }}
      />
    </Screen>
  );
}
