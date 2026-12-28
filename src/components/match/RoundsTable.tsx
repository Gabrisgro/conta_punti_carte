import { Pressable, ScrollView, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import type { MatchState, RoundSnapshot } from '@/engine/standings';
import type { Match, Round } from '@/engine/types';
import { formatDelta, formatNumber } from '@/utils/format';

const CELL = 'min-w-[76px] flex-1 items-center px-1';
const INDEX_CELL = 'w-10 items-center';
const TABULAR = { fontVariant: ['tabular-nums' as const] };

interface RoundsTableProps {
  match: Match;
  state: MatchState;
  onOpenRound: (roundId: string) => void;
}

/** Tutte le mani, dall'ultima. Toccando una riga si modifica la mano. */
export function RoundsTable({ match, state, onOpenRound }: RoundsTableProps) {
  const rows = match.rounds.map((round, index) => ({ round, index, snapshot: state.history[index] })).reverse();
  return (
    <Card className="overflow-hidden">
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="min-w-full">
        <View className="flex-1">
          <View className="flex-row bg-sunken py-2">
            <View className={INDEX_CELL} />
            {match.participants.map(({ id, name }) => (
              <View key={id} className={CELL}>
                <AppText variant="small" tone="muted" numberOfLines={1}>
                  {name}
                </AppText>
              </View>
            ))}
          </View>
          {rows.map(({ round, index, snapshot }) => (
            <RoundRow
              key={round.id}
              match={match}
              round={round}
              number={index + 1}
              snapshot={snapshot}
              onPress={() => onOpenRound(round.id)}
            />
          ))}
        </View>
      </ScrollView>
    </Card>
  );
}

interface RoundRowProps {
  match: Match;
  round: Round;
  number: number;
  snapshot: RoundSnapshot;
  onPress: () => void;
}

function RoundRow({ match, round, number, snapshot, onPress }: RoundRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Modifica la mano ${number}`}
      onPress={onPress}
      className="min-h-[56px] flex-row items-center border-t border-line py-2 active:bg-sunken">
      <View className={INDEX_CELL}>
        <AppText variant="caption" tone="muted">
          {number}
        </AppText>
      </View>
      {match.participants.map(({ id }) => {
        const played = snapshot.playedIds.includes(id);
        const rejoined = snapshot.rejoinedIds.includes(id);
        return (
          <View key={id} className={CELL}>
            <AppText variant="strong" tone={played ? 'ink' : 'muted'} style={TABULAR}>
              {played ? formatDelta(round.scores[id] ?? 0) : '–'}
            </AppText>
            {played && (
              <AppText variant="small" tone="muted" style={TABULAR}>
                {rejoined ? `rientra a ${formatNumber(snapshot.totals[id])}` : formatNumber(snapshot.totals[id])}
              </AppText>
            )}
          </View>
        );
      })}
    </Pressable>
  );
}
