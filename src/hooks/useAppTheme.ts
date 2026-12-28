import * as SystemUI from 'expo-system-ui';
import { useLayoutEffect } from 'react';
import { Platform, useColorScheme } from 'react-native';

import { NAVIGATION_THEME } from '@/constants/navigationTheme';

/** Allinea al tema di sistema tutto ciò che sta dietro alle pagine, così nelle transizioni non si vede altro colore. */
export function useAppTheme() {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const theme = NAVIGATION_THEME[scheme];

  useLayoutEffect(() => {
    SystemUI.setBackgroundColorAsync(theme.colors.background).catch(() => undefined);
    // Su telefono NativeWind segue già il tema di sistema; sul web va messa la classe `dark`.
    if (Platform.OS === 'web') document.documentElement.classList.toggle('dark', scheme === 'dark');
  }, [scheme, theme]);

  return theme;
}
