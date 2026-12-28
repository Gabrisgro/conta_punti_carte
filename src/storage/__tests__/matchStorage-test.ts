import { parseMatches } from '../matchStorage';
import { matchOf, play } from '@/engine/__tests__/helpers';

jest.mock('@react-native-async-storage/async-storage', () => ({ getItem: jest.fn(), setItem: jest.fn() }));

describe('parseMatches', () => {
  const match = play(matchOf('scopa', ['A', 'B']), { A: 3, B: 1 });

  it('rilegge quello che è stato salvato', () => {
    expect(parseMatches(JSON.stringify([match]))).toEqual({ matches: [match], damaged: false });
  });

  it('scarta solo le partite illeggibili e lo segnala', () => {
    const raw = JSON.stringify([match, { id: 'x', gameId: 'inesistente' }, null]);
    expect(parseMatches(raw)).toEqual({ matches: [match], damaged: true });
  });

  it('non si blocca su dati rovinati', () => {
    expect(parseMatches('{non json')).toEqual({ matches: [], damaged: true });
    expect(parseMatches('{}')).toEqual({ matches: [], damaged: true });
  });
});
