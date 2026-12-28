import { closeMatch, createRematch, removeRound } from '../matchMutations';
import { evaluateMatch, participantsForRound } from '../standings';
import { matchOf, play } from './helpers';

const ranking = (match: Parameters<typeof evaluateMatch>[0]) =>
  evaluateMatch(match).standings.map((entry) => [entry.participant.id, entry.total, entry.rank]);

describe('primo al limite', () => {
  const scopa = matchOf('scopa', ['A', 'B']);

  it('resta aperta finché nessuno arriva al limite', () => {
    const state = evaluateMatch(play(scopa, { A: 5, B: 2 }, { A: 5, B: 3 }));
    expect(state).toMatchObject({ finished: false, winnerIds: [], tiebreak: false });
  });

  it('se passano in due vince il punteggio più alto', () => {
    const state = evaluateMatch(play(scopa, { A: 10, B: 9 }, { A: 1, B: 4 }));
    expect(state).toMatchObject({ finished: true, winnerIds: ['B'] });
  });

  it('in parità al limite si gioca ancora', () => {
    const tied = play(scopa, { A: 10, B: 9 }, { A: 1, B: 2 });
    expect(evaluateMatch(tied)).toMatchObject({ finished: false, tiebreak: true });
    expect(evaluateMatch(play(tied, { A: 1, B: 3 })).winnerIds).toEqual(['B']);
  });

  it('si riapre eliminando la mano decisiva', () => {
    const won = play(scopa, { A: 8, B: 2 }, { A: 4, B: 0 });
    expect(evaluateMatch(won).finished).toBe(true);
    expect(evaluateMatch(removeRound(won, won.rounds[1].id, 0)).finished).toBe(false);
  });
});

describe('eliminazione', () => {
  const scala = matchOf('scala40', ['A', 'B', 'C']);

  it('elimina a 101 esatti e fa vincere l’ultimo rimasto', () => {
    const first = play(scala, { A: 0, B: 60, C: 101 });
    expect(evaluateMatch(first)).toMatchObject({ finished: false, activeIds: ['A', 'B'] });
    expect(participantsForRound(first, 1).map(({ id }) => id)).toEqual(['A', 'B']);

    const last = play(first, { A: 0, B: 41 });
    expect(evaluateMatch(last)).toMatchObject({ finished: true, winnerIds: ['A'] });
    expect(ranking(last)).toEqual([['A', 0, 1], ['B', 101, 2], ['C', 101, 3]]);
  });

  it('se sforano tutti insieme vince chi ha meno punti', () => {
    expect(evaluateMatch(play(scala, { A: 130, B: 105, C: 120 }))).toMatchObject({ finished: true, winnerIds: ['B'] });
  });

  it('non conta i punti segnati dopo l’eliminazione', () => {
    const match = play(scala, { A: 0, B: 10, C: 110 }, { A: 5, B: 0, C: 30 });
    expect(evaluateMatch(match).standings.find((entry) => entry.participant.id === 'C')?.total).toBe(110);
  });

  it('con il rientro chi sfora riparte dal più alto fra chi è sotto', () => {
    const match = play(matchOf('scala40', ['A', 'B', 'C'], { variants: ['rejoin'] }), { A: 30, B: 70, C: 120 });
    const state = evaluateMatch(match);
    expect(state).toMatchObject({ finished: false, activeIds: ['A', 'B', 'C'] });
    expect(state.history[0]).toMatchObject({ rejoinedIds: ['C'], totals: { A: 30, B: 70, C: 70 } });
  });

  it('il rientro non vale se ne resta uno solo sotto', () => {
    const match = play(matchOf('scala40', ['A', 'B', 'C'], { variants: ['rejoin'] }), { A: 30, B: 110, C: 120 });
    expect(evaluateMatch(match)).toMatchObject({ finished: true, winnerIds: ['A'] });
  });
});

describe('altre chiusure', () => {
  it('col punteggio più basso vince chi ne ha meno quando qualcuno arriva al limite', () => {
    const match = matchOf('custom', ['A', 'B', 'C'], { winner: 'lowest', target: 50 });
    expect(evaluateMatch(play(match, { A: 10, B: 55, C: 20 }))).toMatchObject({ finished: true, winnerIds: ['A'] });
  });

  it('senza limite finisce solo a mano, anche con vincitori pari', () => {
    const match = play(matchOf('custom', ['A', 'B', 'C'], { target: null }), { A: 900, B: 900, C: 1 });
    expect(evaluateMatch(match).finished).toBe(false);
    const closed = evaluateMatch(closeMatch(match, 1));
    expect(closed.finished).toBe(true);
    expect(closed.winnerIds.sort()).toEqual(['A', 'B']);
  });

  it('la rivincita azzera le mani e tiene nomi e regole', () => {
    const match = closeMatch(play(matchOf('scopa', ['A', 'B'], { target: 21 }), { A: 3, B: 1 }), 1);
    const rematch = createRematch(match, 2);
    expect(rematch).toMatchObject({ rounds: [], closedAt: null, settings: { target: 21 } });
    expect(rematch.participants.map(({ name }) => name)).toEqual(['A', 'B']);
    expect(rematch.id).not.toBe(match.id);
  });
});
