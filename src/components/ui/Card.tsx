import { View } from 'react-native';
import type { ViewProps } from 'react-native';

export function Card({ className = '', ...props }: ViewProps) {
  return <View className={`rounded-3xl border border-line bg-surface ${className}`} {...props} />;
}
