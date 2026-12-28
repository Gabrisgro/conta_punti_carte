import { FlatList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MatchCard } from '@/components/match/MatchCard';
import { AppText } from '@/components/ui/AppText';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { useMatches } from '@/context/MatchesContext';
import { splitMatches } from '@/utils/splitMatches';

const LIST_BOTTOM_SPACE = 24;

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { finished } = splitMatches(useMatches().matches);

  return (
    <View className="flex-1 bg-canvas" style={{ paddingTop: insets.top }}>
      <View className="w-full max-w-2xl flex-1 self-center">
        <ScreenHeader title="Partite finite" />
        <FlatList
          data={finished}
          keyExtractor={(match) => match.id}
          renderItem={({ item }) => <MatchCard match={item} />}
          contentContainerClassName="gap-3 px-4 pt-2"
          contentContainerStyle={{ paddingBottom: insets.bottom + LIST_BOTTOM_SPACE }}
          ListEmptyComponent={
            <AppText tone="muted" className="p-6 text-center">
              Qui trovi le partite che hai concluso.
            </AppText>
          }
        />
      </View>
    </View>
  );
}
