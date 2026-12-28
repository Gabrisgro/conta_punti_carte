import { briscolaWinnerFromPoints, setBriscolaPoints, setBriscolaWinner } from '../briscola';
import { createGuidedEntry, scoreEntry } from '../entryScoring';
import { getFields, setFieldValue, stepCounter } from '../fields';
import { GAMES, GAME_ORDER } from '../games';
import { DRAW } from '../types';
import type { ChiamataEntry, Scala40Entry } from '../types';
import { matchOf } from './helpers';

const scopa = matchOf('scopa', ['A', 'B']);
const burraco = matchOf('burraco', ['A', 'B'], { variants: ['semipulito'] });
const briscola = matchOf('briscola', ['A', 'B']);
const five = matchOf('briscola5', ['A', 'B', 'C', 'D', 'E']);
const scala = matchOf('scala40', ['A', 'B', 'C']);

describe('scopa', () => {
  it('somma punti di mazzo e scope', () => {
    const values = { carte: { A: 1 }, settebello: { A: 1 }, primiera: { A: 1 }, denari: { B: 1 }, scope: { A: 2, B: 1 } };
    expect(scoreEntry({ kind: 'fields', values }, scopa.participants, scopa)).toEqual({
      scores: { A: 5, B: 2 },
      problem: null,
    });
  });

  it('ignora le varianti non attive', () => {
    const values = { carte: { A: 1 }, napola: { A: 4 }, reBello: { B: 1 } };
    expect(scoreEntry({ kind: 'fields', values }, scopa.participants, scopa).scores).toEqual({ A: 1, B: 0 });
    const withVariants = matchOf('scopa', ['A', 'B'], { variants: ['napola', 'reBello'] });
    expect(scoreEntry({ kind: 'fields', values }, scopa.participants, withVariants).scores).toEqual({ A: 5, B: 1 });
  });

  it('assegna i punti di mazzo a uno solo', () => {
    const [carte] = getFields('scopa', []);
    const first = setFieldValue(carte, {}, 'A', 1);
    expect(setFieldValue(carte, first, 'B', 1)).toEqual({ carte: { B: 1 } });
  });

  it('la napola parte da 3 e si ferma a 10', () => {
    const napola = getFields('scopa', ['napola']).find((field) => field.key === 'napola')!;
    expect(stepCounter(napola, 0, 1)).toBe(3);
    expect(stepCounter(napola, 3, 1)).toBe(4);
    expect(stepCounter(napola, 10, 1)).toBe(10);
    expect(stepCounter(napola, 3, -1)).toBe(0);
  });

  it('non salva una mano vuota', () => {
    expect(scoreEntry(createGuidedEntry('scopa'), scopa.participants, scopa).problem).not.toBeNull();
  });
});

describe('burraco', () => {
  it('conta burrachi, chiusura, pozzetto e carte', () => {
    const values = {
      puliti: { A: 1 },
      semipuliti: { B: 1 },
      sporchi: { A: 1, B: 1 },
      chiusura: { A: 1 },
      pozzetto: { B: 1 },
      tavolo: { A: 240, B: 115 },
      mano: { A: 20, B: 60 },
    };
    expect(scoreEntry({ kind: 'fields', values }, burraco.participants, burraco).scores).toEqual({ A: 620, B: 205 });
  });

  it('ammette un punteggio di mano negativo', () => {
    const values = { pozzetto: { B: 1 }, mano: { B: 85 } };
    expect(scoreEntry({ kind: 'fields', values }, burraco.participants, burraco).scores).toEqual({ A: 0, B: -185 });
  });
});

describe('briscola', () => {
  it('chi vince la mano prende 1, il pareggio 0', () => {
    const score = (winnerId: string) =>
      scoreEntry({ kind: 'briscola', winnerId, points: {} }, briscola.participants, briscola);
    expect(score('A')).toEqual({ scores: { A: 1, B: 0 }, problem: null });
    expect(score(DRAW)).toEqual({ scores: { A: 0, B: 0 }, problem: null });
  });

  it('ricava il vincitore dai punti carte', () => {
    expect(briscolaWinnerFromPoints({ A: 71, B: 49 }, briscola.participants)).toBe('A');
    expect(briscolaWinnerFromPoints({ A: 60, B: 60 }, briscola.participants)).toBe(DRAW);
    expect(briscolaWinnerFromPoints({ A: 71 }, briscola.participants)).toBeNull();
  });

  it('in due completa i punti dell’altro e sceglie il vincitore', () => {
    const empty = { kind: 'briscola' as const, winnerId: null, points: {} };
    const filled = setBriscolaPoints(empty, briscola.participants, 'B', 80);
    expect(filled).toMatchObject({ winnerId: 'B', points: { A: 40, B: 80 } });
    expect(setBriscolaPoints(filled, briscola.participants, 'B', undefined).points).toEqual({});
  });

  it('cambiando vincitore a mano scarta i punti che lo smentiscono', () => {
    const filled = { kind: 'briscola' as const, winnerId: 'A', points: { A: 80, B: 40 } };
    expect(setBriscolaWinner(filled, briscola.participants, 'B')).toMatchObject({ winnerId: 'B', points: {} });
    expect(setBriscolaWinner(filled, briscola.participants, 'A').points).toEqual({ A: 80, B: 40 });
  });

  it('segnala punti che non fanno 120', () => {
    const entry = { kind: 'briscola' as const, winnerId: 'A', points: { A: 70, B: 40 } };
    expect(scoreEntry(entry, briscola.participants, briscola).problem).toContain('110');
  });
});

describe('briscola a 5', () => {
  const base: ChiamataEntry = { kind: 'chiamata', callerId: 'A', partnerId: 'B', won: true, bid: 1, capot: false };
  const score = (changes: Partial<ChiamataEntry>) =>
    scoreEntry({ ...base, ...changes }, five.participants, five).scores;

  it('chiamante 2, socio 1, altri -1 (e viceversa)', () => {
    expect(score({})).toEqual({ A: 2, B: 1, C: -1, D: -1, E: -1 });
    expect(score({ won: false })).toEqual({ A: -2, B: -1, C: 1, D: 1, E: 1 });
  });

  it('da solo vale 4', () => {
    expect(score({ partnerId: 'A' })).toEqual({ A: 4, B: -1, C: -1, D: -1, E: -1 });
  });

  it('applica chiamata alta e cappotto', () => {
    expect(score({ bid: 2 })).toEqual({ A: 4, B: 2, C: -2, D: -2, E: -2 });
    expect(score({ bid: 3, capot: true })).toEqual({ A: 12, B: 6, C: -6, D: -6, E: -6 });
  });

  it('è sempre a somma zero', () => {
    for (const partnerId of ['A', 'B']) {
      for (const won of [true, false]) {
        const total = Object.values(score({ partnerId, won, bid: 5, capot: true })).reduce((a, b) => a + b, 0);
        expect(total).toBe(0);
      }
    }
  });
});

describe('scala 40', () => {
  const base: Scala40Entry = { kind: 'scala40', closerId: 'A', doubled: false, points: { A: 9, B: 25, C: 40 } };

  it('chi chiude fa 0, gli altri i punti in mano', () => {
    expect(scoreEntry(base, scala.participants, scala)).toEqual({ scores: { A: 0, B: 25, C: 40 }, problem: null });
  });

  it('la chiusura in mano raddoppia', () => {
    expect(scoreEntry({ ...base, doubled: true }, scala.participants, scala).scores).toEqual({ A: 0, B: 50, C: 80 });
  });

  it('segnala chi non ha ancora i punti', () => {
    expect(scoreEntry({ ...base, points: { B: 25 } }, scala.participants, scala).problem).toContain('C');
  });
});

it('ogni gioco ha un inserimento guidato coerente', () => {
  for (const id of GAME_ORDER) expect(createGuidedEntry(id).kind).toBe(GAMES[id].guidedEntry);
});
