import { Pressable } from 'react-native';

import { AppText } from './AppText';
import type { GameTheme } from '@/constants/gameTheme';
import { tapFeedback } from '@/utils/haptics';

interface ChoiceProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  theme: GameTheme;
  className?: string;
}

/** Pulsante selezionabile, col colore del gioco quando è attivo. */
export function Choice({ label, selected, onPress, theme, className = '' }: ChoiceProps) {
  const press = () => {
    tapFeedback();
    onPress();
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={press}
      className={`min-h-[44px] items-center justify-center rounded-2xl border px-4 active:opacity-70 ${selected ? `${theme.soft} ${theme.border}` : 'border-line bg-surface'} ${className}`}>
      <AppText variant={selected ? 'strong' : 'body'} colorClass={selected ? theme.text : 'text-ink'} numberOfLines={1}>
        {label}
      </AppText>
    </Pressable>
  );
}
