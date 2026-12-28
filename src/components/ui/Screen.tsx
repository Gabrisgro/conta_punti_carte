import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MIN_BOTTOM_SPACE = 16;

interface ScreenProps {
  header?: ReactNode;
  /** Barra fissa in basso, sopra la tastiera. */
  footer?: ReactNode;
  children: ReactNode;
}

export function Screen({ header, footer, children }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const bottom = Math.max(insets.bottom, MIN_BOTTOM_SPACE);

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-canvas">
      <View className="w-full max-w-2xl flex-1 self-center" style={{ paddingTop: insets.top }}>
        {header}
        <ScrollView
          className="flex-1"
          contentContainerClassName="gap-6 px-4 pt-2"
          contentContainerStyle={{ paddingBottom: footer ? MIN_BOTTOM_SPACE : bottom }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag">
          {children}
        </ScrollView>
        {footer && (
          <View className="gap-3 border-t border-line bg-canvas px-4 pt-3" style={{ paddingBottom: bottom }}>
            {footer}
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
