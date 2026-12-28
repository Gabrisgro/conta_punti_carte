import { View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { tapFeedback } from '@/utils/haptics';

interface StepperProps {
  name: string;
  /** Cosa si conta, per gli screen reader. */
  label: string;
  value: number;
  canIncrease: boolean;
  onStep: (direction: 1 | -1) => void;
}

export function Stepper({ name, label, value, canIncrease, onStep }: StepperProps) {
  const step = (direction: 1 | -1) => {
    tapFeedback();
    onStep(direction);
  };
  return (
    <View className="gap-1 rounded-2xl bg-sunken p-1">
      <AppText variant="caption" tone="muted" numberOfLines={1} className="px-2 pt-1 text-center">
        {name}
      </AppText>
      <View className="flex-row items-center justify-between">
        <IconButton icon="minus" label={`Togli ${label}, ${name}`} disabled={value === 0} onPress={() => step(-1)} />
        <AppText variant="total" tone={value === 0 ? 'muted' : 'ink'}>
          {value}
        </AppText>
        <IconButton icon="plus" label={`Aggiungi ${label}, ${name}`} disabled={!canIncrease} onPress={() => step(1)} />
      </View>
    </View>
  );
}
