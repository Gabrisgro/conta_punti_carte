import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import type { Participant, ScoreMap } from '@/engine/types';
import { formatDelta } from '@/utils/format';

/** Riepilogo dei punti della mano, aggiornato mentre si inserisce. */
export function RoundTotals({ participants, scores }: { participants: Participant[]; scores: ScoreMap }) {
  return (
    <View className="flex-row flex-wrap justify-center gap-x-5 gap-y-1">
      {participants.map(({ id, name }) => (
        <View key={id} className="max-w-full flex-row items-baseline gap-1.5">
          <AppText variant="caption" tone="muted" numberOfLines={1} className="shrink">
            {name}
          </AppText>
          <AppText variant="heading">{formatDelta(scores[id] ?? 0)}</AppText>
        </View>
      ))}
    </View>
  );
}
