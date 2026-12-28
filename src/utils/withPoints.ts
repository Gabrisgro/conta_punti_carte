import type { ScoreMap } from '@/engine/types';

/** Imposta i punti di un partecipante; `undefined` li toglie. */
export function withPoints(points: ScoreMap, id: string, value: number | undefined): ScoreMap {
  const { [id]: _previous, ...others } = points;
  return value === undefined ? others : { ...others, [id]: value };
}
