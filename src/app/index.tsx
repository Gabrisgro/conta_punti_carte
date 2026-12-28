import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { MatchCard } from '@/components/match/MatchCard';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Section } from '@/components/ui/Section';
import { GAME_THEME } from '@/constants/gameTheme';
import { useMatches } from '@/context/MatchesContext';
import { GAMES, GAME_ORDER } from '@/engine/games';
import type { GameId } from '@/engine/types';
import { splitMatches } from '@/utils/splitMatches';

const RECENT_COUNT = 3;
const TILE_ICON_SIZE = 32;

const STORAGE_MESSAGES = {
  load: 'Non riesco a leggere le partite salvate. Riavvia l’app: le nuove partite per ora non vengono salvate.',
  save: 'Non riesco a salvare le ultime modifiche. Controlla lo spazio libero sul telefono.',
};

export default function HomeScreen() {
  const { matches, problem } = useMatches();
  const { active, finished } = splitMatches(matches);

  return (
    <Screen>
      <AppText variant="title" className="px-1 pt-4" accessibilityRole="header">
        Conta Punti
      </AppText>
      {problem && <AppText tone="danger">{STORAGE_MESSAGES[problem]}</AppText>}
      {active.length > 0 && (
        <Section title="In corso">
          {active.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </Section>
      )}
      <Section title="Nuova partita">
        <View className="flex-row flex-wrap gap-3">
          {GAME_ORDER.map((id) => (
            <GameTile key={id} id={id} />
          ))}
        </View>
      </Section>
      {finished.length > 0 && (
        <Section
          title="Finite"
          right={
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/history')}
              className="min-h-[44px] justify-center px-2 active:opacity-60">
              <AppText variant="strong">Vedi tutte</AppText>
            </Pressable>
          }>
          {finished.slice(0, RECENT_COUNT).map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </Section>
      )}
    </Screen>
  );
}

function GameTile({ id }: { id: GameId }) {
  const theme = GAME_THEME[id];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={GAMES[id].name}
      onPress={() => router.push({ pathname: '/new/[gameId]', params: { gameId: id } })}
      className={`min-h-[112px] min-w-[45%] flex-1 justify-between rounded-3xl p-4 active:opacity-70 ${theme.soft}`}>
      <Icon name={theme.icon} size={TILE_ICON_SIZE} className={theme.text} />
      <AppText variant="heading" colorClass={theme.text}>
        {GAMES[id].name}
      </AppText>
    </Pressable>
  );
}
