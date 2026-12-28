import { View } from 'react-native';

import type { GameTheme } from '@/constants/gameTheme';

interface ProgressBarProps {
  value: number;
  target: number;
  theme: GameTheme;
}

export function ProgressBar({ value, target, theme }: ProgressBarProps) {
  const percent = Math.min(Math.max(value / target, 0), 1) * 100;
  return (
    <View className="h-1.5 overflow-hidden rounded-full bg-sunken">
      <View className={`h-full rounded-full ${theme.solid}`} style={{ width: `${percent}%` }} />
    </View>
  );
}
