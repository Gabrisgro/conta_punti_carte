import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { NumberInput } from '@/components/ui/NumberInput';

/** Campo numerico col nome del partecipante sopra. */
export function LabeledNumber({ label, ...props }: ComponentProps<typeof NumberInput>) {
  return (
    <View className="gap-1">
      <AppText variant="caption" tone="muted" numberOfLines={1} className="px-1">
        {label}
      </AppText>
      <NumberInput label={label} {...props} />
    </View>
  );
}
