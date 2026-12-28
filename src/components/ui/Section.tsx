import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from './AppText';

interface SectionProps {
  title: string;
  hint?: string;
  right?: ReactNode;
  children: ReactNode;
}

export function Section({ title, hint, right, children }: SectionProps) {
  return (
    <View className="gap-3">
      <View className="flex-row items-end justify-between gap-3 px-1">
        <View className="flex-1">
          <AppText variant="heading" accessibilityRole="header">
            {title}
          </AppText>
          {hint && (
            <AppText variant="caption" tone="muted">
              {hint}
            </AppText>
          )}
        </View>
        {right}
      </View>
      {children}
    </View>
  );
}
