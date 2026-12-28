import { View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { GAME_THEME } from '@/constants/gameTheme';
import type { GameId } from '@/engine/types';

const ICON_SIZE = 24;

export function GameBadge({ gameId }: { gameId: GameId }) {
  const theme = GAME_THEME[gameId];
  return (
    <View className={`h-12 w-12 items-center justify-center rounded-2xl ${theme.soft}`}>
      <Icon name={theme.icon} size={ICON_SIZE} className={theme.text} />
    </View>
  );
}
