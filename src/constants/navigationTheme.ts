import { DarkTheme, DefaultTheme } from 'expo-router';

/**
 * Colori per ciò che sta fuori dalle pagine: navigatore e finestra dell'app.
 * Lì le classi di NativeWind non arrivano, quindi i valori ripetono quelli di global.css.
 */
export const NAVIGATION_THEME = {
  light: {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: '#F6F4EF', card: '#F6F4EF', text: '#211E1A', border: '#E2DDD2' },
  },
  dark: {
    ...DarkTheme,
    colors: { ...DarkTheme.colors, background: '#141311', card: '#141311', text: '#F3EFE8', border: '#34302B' },
  },
};
