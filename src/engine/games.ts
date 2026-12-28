import type { EntryKind, GameId, MatchSettings, ParticipantKind } from './types';

export interface CountRange {
  min: number;
  max: number;
  initial: number;
}

export interface Variant {
  id: string;
  label: string;
  hint: string;
}

export interface GameRules {
  id: GameId;
  name: string;
  tagline: string;
  /** Quanti partecipanti sono ammessi per tipo. Tipo assente = non disponibile. */
  counts: Partial<Record<ParticipantKind, CountRange>>;
  /** Forma di inserimento guidato; `manual` se il gioco non ne ha una. */
  guidedEntry: EntryKind;
  defaults: MatchSettings;
  targetOptions: number[];
  /** Cosa rappresenta il limite: "punti" o "mani vinte". */
  targetUnit: string;
  allowNoTarget: boolean;
  variants: Variant[];
}

export const VARIANT = {
  napola: 'napola',
  reBello: 'reBello',
  semipulito: 'semipulito',
  rejoin: 'rejoin',
} as const;

export const GAMES: Record<GameId, GameRules> = {
  scopa: {
    id: 'scopa',
    name: 'Scopa',
    tagline: 'Carte, denari, settebello, primiera e scope',
    counts: { players: { min: 2, max: 4, initial: 2 }, teams: { min: 2, max: 3, initial: 2 } },
    guidedEntry: 'fields',
    defaults: { winner: 'highest', target: 11, elimination: false, variants: [] },
    targetOptions: [11, 16, 21],
    targetUnit: 'punti',
    allowNoTarget: false,
    variants: [
      { id: VARIANT.reBello, label: 'Re bello', hint: 'Il re di denari vale 1 punto' },
      { id: VARIANT.napola, label: 'Napola', hint: 'Asso, 2 e 3 di denari valgono 3 punti, più le carte di seguito' },
    ],
  },
  briscola: {
    id: 'briscola',
    name: 'Briscola',
    tagline: 'Si contano le mani vinte',
    counts: { players: { min: 2, max: 4, initial: 2 }, teams: { min: 2, max: 3, initial: 2 } },
    guidedEntry: 'briscola',
    defaults: { winner: 'highest', target: 3, elimination: false, variants: [] },
    targetOptions: [2, 3, 5],
    targetUnit: 'mani vinte',
    allowNoTarget: true,
    variants: [],
  },
  briscola5: {
    id: 'briscola5',
    name: 'Briscola a 5',
    tagline: 'Chiamante e socio contro gli altri tre',
    counts: { players: { min: 5, max: 5, initial: 5 } },
    guidedEntry: 'chiamata',
    defaults: { winner: 'highest', target: null, elimination: false, variants: [] },
    targetOptions: [10, 15, 20],
    targetUnit: 'punti',
    allowNoTarget: true,
    variants: [],
  },
  burraco: {
    id: 'burraco',
    name: 'Burraco',
    tagline: 'Burrachi, chiusura, pozzetto e punti carte',
    counts: { players: { min: 2, max: 4, initial: 2 }, teams: { min: 2, max: 3, initial: 2 } },
    guidedEntry: 'fields',
    defaults: { winner: 'highest', target: 2005, elimination: false, variants: [] },
    targetOptions: [505, 1005, 2005],
    targetUnit: 'punti',
    allowNoTarget: false,
    variants: [{ id: VARIANT.semipulito, label: 'Burraco semipulito', hint: 'Vale 150 punti' }],
  },
  scala40: {
    id: 'scala40',
    name: 'Scala 40',
    tagline: 'Chi arriva al limite è fuori',
    counts: { players: { min: 2, max: 6, initial: 3 } },
    guidedEntry: 'scala40',
    defaults: { winner: 'lowest', target: 101, elimination: true, variants: [] },
    targetOptions: [101, 151, 201],
    targetUnit: 'punti',
    allowNoTarget: false,
    variants: [
      {
        id: VARIANT.rejoin,
        label: 'Rientro',
        hint: 'Chi sfora rientra col punteggio più alto fra chi è ancora sotto, se ne restano almeno due',
      },
    ],
  },
  custom: {
    id: 'custom',
    name: 'Personalizzata',
    tagline: 'Un altro gioco, con le tue regole',
    counts: { players: { min: 2, max: 10, initial: 4 }, teams: { min: 2, max: 6, initial: 2 } },
    guidedEntry: 'manual',
    defaults: { winner: 'highest', target: 100, elimination: false, variants: [] },
    targetOptions: [21, 50, 100, 500],
    targetUnit: 'punti',
    allowNoTarget: true,
    variants: [],
  },
};

export const GAME_ORDER: GameId[] = ['scopa', 'briscola', 'burraco', 'scala40', 'briscola5', 'custom'];

export function isGameId(value: unknown): value is GameId {
  return typeof value === 'string' && Object.hasOwn(GAMES, value);
}
