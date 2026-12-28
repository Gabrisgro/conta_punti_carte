import { VARIANT } from './games';
import type { FieldValues, GameId, Participant, ScoreMap } from './types';

/**
 * Voce di punteggio di un gioco. Il valore di ogni partecipante viene moltiplicato per `points`.
 * - `single`: la prende uno solo, o nessuno
 * - `counter`: quante ne ha fatte
 * - `flag`: sì/no per ciascuno
 * - `number`: punti contati a mano
 */
export interface ScoreField {
  key: string;
  type: 'single' | 'counter' | 'flag' | 'number';
  label: string;
  points: number;
  hint?: string;
  /** Mostrata solo se la variante è attiva. */
  variant?: string;
  /** Per i contatori: massimo, primo valore dopo lo zero, uno solo può averne. */
  max?: number;
  firstStep?: number;
  exclusive?: boolean;
}

const SCOPA_FIELDS: ScoreField[] = [
  { key: 'carte', type: 'single', label: 'Carte', points: 1 },
  { key: 'denari', type: 'single', label: 'Denari', points: 1 },
  { key: 'settebello', type: 'single', label: 'Settebello', points: 1 },
  { key: 'primiera', type: 'single', label: 'Primiera', points: 1 },
  { key: 'reBello', type: 'single', label: 'Re bello', points: 1, variant: VARIANT.reBello },
  { key: 'scope', type: 'counter', label: 'Scope', points: 1 },
  {
    key: 'napola',
    type: 'counter',
    label: 'Napola',
    points: 1,
    variant: VARIANT.napola,
    firstStep: 3,
    max: 10,
    exclusive: true,
  },
];

const BURRACO_FIELDS: ScoreField[] = [
  { key: 'puliti', type: 'counter', label: 'Burrachi puliti', points: 200 },
  { key: 'semipuliti', type: 'counter', label: 'Burrachi semipuliti', points: 150, variant: VARIANT.semipulito },
  { key: 'sporchi', type: 'counter', label: 'Burrachi sporchi', points: 100 },
  { key: 'chiusura', type: 'single', label: 'Chiusura', points: 100 },
  { key: 'pozzetto', type: 'flag', label: 'Pozzetto non preso', points: -100 },
  { key: 'tavolo', type: 'number', label: 'Carte sul tavolo', points: 1, hint: 'Senza i premi dei burrachi' },
  { key: 'mano', type: 'number', label: 'Carte rimaste in mano', points: -1, hint: 'Vengono sottratte' },
];

const FIELDS_BY_GAME: Partial<Record<GameId, ScoreField[]>> = {
  scopa: SCOPA_FIELDS,
  burraco: BURRACO_FIELDS,
};

export function getFields(gameId: GameId, variants: string[]): ScoreField[] {
  const fields = FIELDS_BY_GAME[gameId] ?? [];
  return fields.filter((field) => !field.variant || variants.includes(field.variant));
}

export function scoreFields(fields: ScoreField[], values: FieldValues, participants: Participant[]): ScoreMap {
  return Object.fromEntries(
    participants.map(({ id }) => [
      id,
      fields.reduce((sum, field) => sum + (values[field.key]?.[id] ?? 0) * field.points, 0),
    ]),
  );
}

/** Assegna un valore rispettando le voci che può avere un solo partecipante. */
export function setFieldValue(
  field: ScoreField,
  values: FieldValues,
  participantId: string,
  value: number,
): FieldValues {
  const onlyOne = field.type === 'single' || field.exclusive;
  const previous = onlyOne ? {} : values[field.key];
  return { ...values, [field.key]: { ...previous, [participantId]: value } };
}

/** Prossimo valore di un contatore premendo + o −, saltando i valori non validi. */
export function stepCounter(field: ScoreField, current: number, direction: 1 | -1): number {
  const first = field.firstStep ?? 1;
  if (direction === 1) return Math.min(current === 0 ? first : current + 1, field.max ?? Infinity);
  return current <= first ? 0 : current - 1;
}
