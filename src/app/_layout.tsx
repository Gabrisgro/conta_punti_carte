import '../../global.css';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { MatchesProvider, useMatches } from '@/context/MatchesContext';
import { useWebTheme } from '@/hooks/useWebTheme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useWebTheme();
  return (
    <MatchesProvider>
      <StatusBar style="auto" />
      <Navigator />
    </MatchesProvider>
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
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      {/* A tutto schermo: nel foglio modale di iOS la tastiera coprirebbe il pulsante per salvare. */}
      <Stack.Screen name="match/[id]/round" options={{ presentation: 'fullScreenModal' }} />
    </Stack>
  );
}
