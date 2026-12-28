import { View } from 'react-native';

import { ProgressBar } from './ProgressBar';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { GAME_THEME } from '@/constants/gameTheme';
import type { GameTheme } from '@/constants/gameTheme';
import type { MatchState, Standing } from '@/engine/standings';
import type { Match } from '@/engine/types';
import { formatNumber } from '@/utils/format';

const DUEL_SIZE = 2;
const TABULAR = { fontVariant: ['tabular-nums' as const] };

/** I totali lunghi ("−1.540") devono stare in mezza schermata. */
function duelTextSize(totals: number[]): string {
  const longest = Math.max(...totals.map((total) => formatNumber(total).length));
  if (longest <= 3) return 'text-6xl';
  return longest <= 5 ? 'text-5xl' : 'text-4xl';
}

interface ScoreBoardProps {
  match: Match;
  state: MatchState;
}

interface ScoreItemProps {
  standing: Standing;
  leading: boolean;
  target: number | null;
  theme: GameTheme;
}

export function ScoreBoard({ match, state }: ScoreBoardProps) {
  const { standings, history } = state;
  const theme = GAME_THEME[match.gameId];
  const everyoneTied = standings.every((standing) => standing.rank === 1);
  const itemProps = (standing: Standing) => ({
    standing,
    theme,
    target: match.settings.target,
    leading: history.length > 0 && !everyoneTied && standing.rank === 1,
  });

  if (match.participants.length === DUEL_SIZE) {
    // In due l'ordine resta fisso, così ognuno ritrova il suo lato.
    const byId = new Map(standings.map((standing) => [standing.participant.id, standing]));
    const sizeClass = duelTextSize(standings.map(({ total }) => total));
    return (
      <View className="flex-row gap-3">
        {match.participants.map(({ id }) => (
          <DuelCard key={id} sizeClass={sizeClass} {...itemProps(byId.get(id)!)} />
        ))}
      </View>
    );
  }
  return (
    <Card className="py-2">
      {standings.map((standing) => (
        <ScoreRow key={standing.participant.id} {...itemProps(standing)} />
      ))}
    </Card>
  );
}

function DuelCard({ standing, leading, target, theme, sizeClass }: ScoreItemProps & { sizeClass: string }) {
  const { participant, total } = standing;
  return (
    <Card className={`flex-1 gap-3 p-4 ${leading ? theme.border : ''}`}>
      <View>
        <View className="flex-row items-center gap-1">
          <AppText variant="strong" numberOfLines={1} className="shrink">
            {participant.name}
          </AppText>
          {leading && <Icon name="crown" size={18} className={theme.text} />}
        </View>
        {participant.members && (
          <AppText variant="small" tone="muted" numberOfLines={2}>
            {participant.members}
          </AppText>
        )}
      </View>
      <View className="flex-1 justify-end gap-3">
        <AppText variant="display" adjustsFontSizeToFit numberOfLines={1} className={sizeClass} style={TABULAR}>
          {formatNumber(total)}
        </AppText>
        {target !== null && <ProgressBar value={total} target={target} theme={theme} />}
      </View>
    </Card>
  );
}

function ScoreRow({ standing, leading, target, theme }: ScoreItemProps) {
  const { participant, total, rank, eliminated } = standing;
  return (
    <View className={`gap-2 px-4 py-3 ${eliminated ? 'opacity-50' : ''}`}>
      <View className="flex-row items-center gap-3">
        <AppText variant="strong" tone="muted" className="w-5 text-center">
          {rank}
        </AppText>
        <View className="flex-1">
          <View className="flex-row items-center gap-1">
            <AppText variant="strong" numberOfLines={1} className="shrink">
              {participant.name}
            </AppText>
            {leading && <Icon name="crown" size={18} className={theme.text} />}
          </View>
          {(eliminated || participant.members) && (
            <AppText variant="small" tone="muted" numberOfLines={1}>
              {eliminated ? 'Fuori gioco' : participant.members}
            </AppText>
          )}
        </View>
        <AppText variant="total" style={TABULAR}>
          {formatNumber(total)}
        </AppText>
      </View>
      {target !== null && !eliminated && (
        <View className="pl-8">
          <ProgressBar value={total} target={target} theme={theme} />
        </View>
      )}
    </View>
  );
}
