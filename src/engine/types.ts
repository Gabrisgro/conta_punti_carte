export type GameId = 'scopa' | 'briscola' | 'briscola5' | 'burraco' | 'scala40' | 'custom';

export type ParticipantKind = 'players' | 'teams';

/** Chi segna punti: un giocatore singolo oppure una squadra. */
export interface Participant {
  id: string;
  name: string;
  /** Solo per le squadre: i nomi dei componenti, testo libero. */
  members?: string;
}

export interface MatchSettings {
  winner: 'highest' | 'lowest';
  /** Punteggio che chiude la partita (o elimina). `null` = nessun limite. */
  target: number | null;
  /** Chi arriva al limite esce, vince l'ultimo rimasto. */
  elimination: boolean;
  /** Regole opzionali attive, vedi `variants` in games.ts. */
  variants: string[];
}

export type ScoreMap = Record<string, number>;

/** Per ogni voce del gioco, il valore di ciascun partecipante. */
export type FieldValues = Record<string, ScoreMap>;

export interface ManualEntry {
  kind: 'manual';
  points: ScoreMap;
}

export interface FieldsEntry {
  kind: 'fields';
  values: FieldValues;
}

export const DRAW = 'draw';

export interface BriscolaEntry {
  kind: 'briscola';
  /** Id del vincitore, `DRAW` per il pareggio, `null` se non ancora scelto. */
  winnerId: string | null;
  /** Punti carte (facoltativi, su 120). */
  points: ScoreMap;
}

export interface ChiamataEntry {
  kind: 'chiamata';
  callerId: string | null;
  /** Uguale a `callerId` se il chiamante gioca da solo. */
  partnerId: string | null;
  won: boolean | null;
  /** Moltiplicatore dato dai punti chiamati (1 = 61-70, 2 = 71-80, ...). */
  bid: number;
  capot: boolean;
}

export interface Scala40Entry {
  kind: 'scala40';
  closerId: string | null;
  /** Chiusura in mano: gli avversari pagano doppio. */
  doubled: boolean;
  points: ScoreMap;
}

export type RoundEntry = ManualEntry | FieldsEntry | BriscolaEntry | ChiamataEntry | Scala40Entry;
export type EntryKind = RoundEntry['kind'];

export interface Round {
  id: string;
  createdAt: number;
  scores: ScoreMap;
  /** Come è stata inserita la mano, per poterla modificare. */
  entry: RoundEntry;
}

export interface Match {
  id: string;
  gameId: GameId;
  title: string;
  kind: ParticipantKind;
  participants: Participant[];
  settings: MatchSettings;
  rounds: Round[];
  createdAt: number;
  updatedAt: number;
  /** Valorizzato solo se la partita è stata chiusa a mano. */
  closedAt: number | null;
}
