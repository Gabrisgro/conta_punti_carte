import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { EntryForm } from '@/components/round/EntryForm';
import { RoundTotals } from '@/components/round/RoundTotals';
import { useRoundEditor } from '@/components/round/useRoundEditor';
import type { EntryMode } from '@/components/round/useRoundEditor';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { IconButton } from '@/components/ui/IconButton';
import { Screen } from '@/components/ui/Screen';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Segmented } from '@/components/ui/Segmented';
import { GAME_THEME } from '@/constants/gameTheme';
import { useMatch, useMatches } from '@/context/MatchesContext';
import { addRound, removeRound, updateRound } from '@/engine/matchMutations';
import type { Match } from '@/engine/types';
import { successFeedback } from '@/utils/haptics';

const MODE_OPTIONS: { value: EntryMode; label: string }[] = [
  { value: 'guided', label: 'Guidato' },
  { value: 'manual', label: 'A mano' },
];

export default function RoundScreen() {
  const { id, roundId } = useLocalSearchParams<{ id: string; roundId?: string }>();
  const match = useMatch(id);
  if (!match) return <Redirect href="/" />;
  return <RoundEditor match={match} roundId={roundId} />;
}

function RoundEditor({ match, roundId }: { match: Match; roundId?: string }) {
  const { updateMatch } = useMatches();
  const editor = useRoundEditor(match, roundId);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { entry, scores, problem, participants } = editor;

  const close = () =>
    router.canGoBack() ? router.back() : router.replace({ pathname: '/match/[id]', params: { id: match.id } });

  const save = () => {
    updateMatch(match.id, (current) =>
      roundId
        ? updateRound(current, roundId, entry, scores, Date.now())
        : addRound(current, entry, scores, Date.now()),
    );
    successFeedback();
    close();
  };

  const remove = () => {
    if (!roundId) return;
    setConfirmDelete(false);
    updateMatch(match.id, (current) => removeRound(current, roundId, Date.now()));
    close();
  };

  return (
    <Screen
      header={
        <ScreenHeader
          icon="close"
          title={`Mano ${editor.number}`}
          subtitle={match.title}
          right={
            roundId && (
              <IconButton icon="trash-can-outline" label="Elimina mano" onPress={() => setConfirmDelete(true)} iconClass="text-danger" />
            )
          }
        />
      }
      footer={
        <>
          <RoundTotals participants={participants} scores={scores} />
          {problem && (
            <AppText variant="caption" tone="muted" className="text-center">
              {problem}
            </AppText>
          )}
          <Button label={roundId ? 'Salva modifiche' : 'Salva mano'} onPress={save} disabled={problem !== null} />
        </>
      }>
      {editor.hasGuided && <Segmented options={MODE_OPTIONS} value={editor.mode} onChange={editor.changeMode} />}
      <EntryForm
        entry={entry}
        onChange={editor.setEntry}
        participants={participants}
        theme={GAME_THEME[match.gameId]}
        gameId={match.gameId}
        variants={match.settings.variants}
      />
      <Dialog
        visible={confirmDelete}
        title={`Eliminare la mano ${editor.number}?`}
        message="I totali vengono ricalcolati."
        onClose={() => setConfirmDelete(false)}>
        <Button label="Elimina" variant="danger" onPress={remove} />
        <Button label="Annulla" variant="secondary" onPress={() => setConfirmDelete(false)} />
      </Dialog>
    </Screen>
  );
}
