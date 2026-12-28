import type { ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';

import { AppText } from './AppText';

interface DialogProps {
  visible: boolean;
  title: string;
  message?: string;
  onClose: () => void;
  /** I pulsanti, dal più importante. */
  children: ReactNode;
}

/** Finestra di dialogo: `Alert` di React Native non funziona sul web. */
export function Dialog({ visible, title, message, onClose, children }: DialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center p-6">
        <Pressable
          accessibilityLabel="Chiudi"
          onPress={onClose}
          className="absolute bottom-0 left-0 right-0 top-0 bg-black/50"
        />
        <View className="w-full max-w-sm gap-5 rounded-3xl border border-line bg-canvas p-5" accessibilityViewIsModal>
          <View className="gap-1">
            <AppText variant="heading" accessibilityRole="header">
              {title}
            </AppText>
            {message && <AppText tone="muted">{message}</AppText>}
          </View>
          <View className="gap-2">{children}</View>
        </View>
      </View>
    </Modal>
  );
}
