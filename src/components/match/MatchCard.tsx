import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { GameBadge } from './GameBadge';
import { winnerText } from './ResultBanner';
import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { evaluateMatch } from '@/engine/standings';
import type { Match } from '@/engine/types';
import { formatDate, formatNumber } from '@/utils/format';

export function MatchCard({ match }: { match: Match }) {
  const state = evaluateMatch(match);
  const totals = new Map(state.standings.map(({ participant, total }) => [participant.id, total]));
  const score = match.participants.map(({ id, name }) => `${name} ${formatNumber(totals.get(id) ?? 0)}`).join(' · ');

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/match/[id]', params: { id: match.id } })}
      className="flex-row items-center gap-3 rounded-3xl border border-line bg-surface p-3 active:opacity-70">
      <GameBadge gameId={match.gameId} />
      <View className="flex-1">
        <AppText variant="strong" numberOfLines={1}>
          {state.finished ? winnerText(match, state) : match.title}
        </AppText>
        <AppText variant="caption" tone="muted" numberOfLines={1}>
          {score}
        </AppText>
        <AppText variant="small" tone="muted" numberOfLines={1}>
          {state.finished ? `${match.title} · ${formatDate(match.updatedAt)}` : formatDate(match.updatedAt)}
        </AppText>
      </View>
      <Icon name="chevron-right" className="text-muted" />
    </Pressable>
  );
}
