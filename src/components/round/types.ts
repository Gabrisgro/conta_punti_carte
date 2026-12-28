import type { GameTheme } from '@/constants/gameTheme';
import type { Match, Participant, RoundEntry } from '@/engine/types';

export interface EntryFormProps<T extends RoundEntry> {
  entry: T;
  onChange: (entry: T) => void;
  participants: Participant[];
  theme: GameTheme;
}

export interface FieldsFormContext {
  gameId: Match['gameId'];
  variants: string[];
}
