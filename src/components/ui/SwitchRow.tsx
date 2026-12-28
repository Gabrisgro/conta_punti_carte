import { Pressable, View } from 'react-native';

import { AppText } from './AppText';
import type { GameTheme } from '@/constants/gameTheme';
import { tapFeedback } from '@/utils/haptics';

interface SwitchRowProps {
  label: string;
  hint?: string;
  value: boolean;
  onChange: (value: boolean) => void;
  theme: GameTheme;
}

export function SwitchRow({ label, hint, value, onChange, theme }: SwitchRowProps) {
  const toggle = () => {
    tapFeedback();
    onChange(!value);
  };
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={label}
      onPress={toggle}
      className="min-h-[56px] flex-row items-center gap-3 px-4 py-3">
      <View className="flex-1">
        <AppText variant="strong">{label}</AppText>
        {hint && (
          <AppText variant="caption" tone="muted">
            {hint}
          </AppText>
        )}
      </View>
      <View className={`h-7 w-12 justify-center rounded-full px-1 ${value ? `items-end ${theme.solid}` : 'items-start bg-line'}`}>
        <View className="h-5 w-5 rounded-full bg-white" />
      </View>
    </Pressable>
  );
}
