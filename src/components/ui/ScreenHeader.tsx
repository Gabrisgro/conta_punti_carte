import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from './AppText';
import { IconButton } from './IconButton';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  icon?: 'chevron-left' | 'close';
  right?: ReactNode;
}

export function ScreenHeader({ title, subtitle, icon = 'chevron-left', right }: ScreenHeaderProps) {
  return (
    <View className="min-h-[56px] flex-row items-center gap-1 px-2 py-1">
      <IconButton icon={icon} label={icon === 'close' ? 'Chiudi' : 'Indietro'} onPress={goBack} />
      <View className="flex-1">
        <AppText variant="heading" numberOfLines={1} accessibilityRole="header">
          {title}
        </AppText>
        {subtitle && (
          <AppText variant="caption" tone="muted" numberOfLines={1}>
            {subtitle}
          </AppText>
        )}
      </View>
      {right}
    </View>
  );
}
