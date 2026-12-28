import { useLayoutEffect } from 'react';
import { Platform, useColorScheme } from 'react-native';

/** Su telefono NativeWind segue già il tema di sistema; sul web va messa la classe `dark`. */
export function useWebTheme(): void {
  const scheme = useColorScheme();
  useLayoutEffect(() => {
    if (Platform.OS === 'web') document.documentElement.classList.toggle('dark', scheme === 'dark');
  }, [scheme]);
}
