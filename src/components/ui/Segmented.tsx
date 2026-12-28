import { Pressable, View } from 'react-native';

import { AppText } from './AppText';

interface SegmentedProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ options, value, onChange }: SegmentedProps<T>) {
  return (
    <View className="flex-row rounded-2xl bg-sunken p-1" accessibilityRole="radiogroup">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => onChange(option.value)}
            className={`min-h-[40px] flex-1 items-center justify-center rounded-xl px-2 ${selected ? 'bg-surface dark:bg-line' : ''}`}>
            <AppText variant={selected ? 'strong' : 'body'} tone={selected ? 'ink' : 'muted'} numberOfLines={1}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
