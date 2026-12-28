import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Icon } from '@/components/ui/Icon';
import { GAME_THEME } from '@/constants/gameTheme';
import type { MatchState } from '@/engine/standings';
import type { Match } from '@/engine/types';
import { joinNames } from '@/utils/format';

const TROPHY_SIZE = 40;

export function winnerText(match: Match, state: MatchState): string {
  const winners = match.participants.filter(({ id }) => state.winnerIds.includes(id)).map(({ name }) => name);
  if (winners.length > 1) return `Parità tra ${joinNames(winners)}`;
  // "Noi" e "Loro" vogliono il verbo al plurale.
  const plural: Record<string, string> = { noi: 'Vinciamo noi!', loro: 'Vincono loro' };
  return plural[winners[0].toLowerCase()] ?? `Vince ${winners[0]}!`;
}

export function ResultBanner({ match, state }: { match: Match; state: MatchState }) {
  const theme = GAME_THEME[match.gameId];
  const rounds = match.rounds.length;
  return (
    <View className={`items-center gap-2 rounded-3xl p-6 ${theme.soft}`} accessibilityLiveRegion="polite">
      <Icon name="trophy" size={TROPHY_SIZE} className={theme.text} />
      <AppText variant="title" colorClass={theme.text} className="text-center">
        {winnerText(match, state)}
      </AppText>
      <AppText variant="caption" colorClass={theme.text}>
        {rounds === 1 ? 'Dopo 1 mano' : `Dopo ${rounds} mani`}
      </AppText>
    </View>
  );
}
