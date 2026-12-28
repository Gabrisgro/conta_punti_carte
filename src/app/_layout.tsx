import '../../global.css';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useFonts } from 'expo-font';
import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { MatchesProvider, useMatches } from '@/context/MatchesContext';
import { useAppTheme } from '@/hooks/useAppTheme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const theme = useAppTheme();
  return (
    <ThemeProvider value={theme}>
      <MatchesProvider>
        <StatusBar style="auto" />
        <Navigator />
      </MatchesProvider>
    </ThemeProvider>
  );
}

function Navigator() {
  const { loaded } = useMatches();
  const [iconsLoaded, iconsError] = useFonts(MaterialCommunityIcons.font);
  const ready = loaded && (iconsLoaded || iconsError !== null);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  // Le schermate partono solo a dati caricati, così un link diretto trova la sua partita.
  if (!ready) return null;
  return (
    // `ios_from_right` fa scorrere insieme le due pagine, sempre opache: l'animazione predefinita
    // di Android usa la trasparenza e lascia intravedere lo sfondo. Su iOS equivale a quella di sistema.
    <Stack screenOptions={{ headerShown: false, animation: 'ios_from_right' }}>
      <Stack.Screen name="index" />
      {/* A tutto schermo: nel foglio modale di iOS la tastiera coprirebbe il pulsante per salvare. */}
      <Stack.Screen name="match/[id]/round" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
    </Stack>
  );
}
