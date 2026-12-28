import { formatDelta, formatNumber, joinNames } from '../format';
import { getRecentNames } from '../recentNames';
import { splitMatches } from '../splitMatches';
import { matchOf, play } from '@/engine/__tests__/helpers';

it('formatta numeri e differenze', () => {
  expect([0, 2005, -1540, 1234567].map(formatNumber)).toEqual(['0', '2.005', '−1.540', '1.234.567']);
  expect([5, 0, -100].map(formatDelta)).toEqual(['+5', '0', '−100']);
});

it('unisce i nomi', () => {
  expect(joinNames(['Anna', 'Marco', 'Giulia'])).toBe('Anna, Marco e Giulia');
});

it('suggerisce i nomi recenti senza doppioni e del tipo giusto', () => {
  const teams = { ...matchOf('scopa', ['Noi', 'Loro']), kind: 'teams' as const };
  const matches = [matchOf('scopa', ['Anna', 'Marco']), teams, matchOf('scopa', ['anna', 'Giulia'])];
  expect(getRecentNames(matches, 'players')).toEqual(['Anna', 'Marco', 'Giulia']);
});

it('separa le partite finite, dalla più recente', () => {
  const open = { ...matchOf('scopa', ['A', 'B']), updatedAt: 1 };
  const recent = { ...matchOf('scopa', ['A', 'B']), updatedAt: 5 };
  const won = { ...play(matchOf('scopa', ['A', 'B']), { A: 11, B: 0 }), updatedAt: 3 };
  const { active, finished } = splitMatches([open, won, recent]);
  expect(active).toEqual([recent, open]);
  expect(finished).toEqual([won]);
});
