import type { IconName } from '@/components/ui/Icon';
import type { GameId } from '@/engine/types';

export interface GameTheme {
  icon: IconName;
  /** Sfondo tenue, per icone ed elementi selezionati. */
  soft: string;
  /** Testo e icone sopra lo sfondo tenue. */
  text: string;
  /** Bordo degli elementi selezionati. */
  border: string;
  /** Riempimento pieno, per le barre. */
  solid: string;
}

export const GAME_THEME: Record<GameId, GameTheme> = {
  scopa: {
    icon: 'broom',
    soft: 'bg-amber-100 dark:bg-amber-900/40',
    text: 'text-amber-800 dark:text-amber-300',
    border: 'border-amber-500',
    solid: 'bg-amber-500',
  },
  briscola: {
    icon: 'cards-club',
    soft: 'bg-emerald-100 dark:bg-emerald-900/40',
    text: 'text-emerald-800 dark:text-emerald-300',
    border: 'border-emerald-500',
    solid: 'bg-emerald-500',
  },
  briscola5: {
    icon: 'account-voice',
    soft: 'bg-sky-100 dark:bg-sky-900/40',
    text: 'text-sky-800 dark:text-sky-300',
    border: 'border-sky-500',
    solid: 'bg-sky-500',
  },
  burraco: {
    icon: 'cards-playing-heart-multiple',
    soft: 'bg-rose-100 dark:bg-rose-900/40',
    text: 'text-rose-800 dark:text-rose-300',
    border: 'border-rose-500',
    solid: 'bg-rose-500',
  },
  scala40: {
    icon: 'stairs',
    soft: 'bg-indigo-100 dark:bg-indigo-900/40',
    text: 'text-indigo-800 dark:text-indigo-300',
    border: 'border-indigo-500',
    solid: 'bg-indigo-500',
  },
  custom: {
    icon: 'tune-variant',
    soft: 'bg-stone-200 dark:bg-stone-700/60',
    text: 'text-stone-700 dark:text-stone-300',
    border: 'border-stone-500',
    solid: 'bg-stone-500',
  },
};
