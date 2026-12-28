import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const enabled = Platform.OS !== 'web';

export function tapFeedback(): void {
  if (enabled) Haptics.selectionAsync().catch(() => undefined);
}

export function successFeedback(): void {
  if (enabled) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
}
