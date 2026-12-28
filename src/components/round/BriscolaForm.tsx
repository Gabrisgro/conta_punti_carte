import { CellGrid } from './CellGrid';
import { LabeledNumber } from './LabeledNumber';
import type { EntryFormProps } from './types';
import { Card } from '@/components/ui/Card';
import { Choice } from '@/components/ui/Choice';
import { Section } from '@/components/ui/Section';
import { BRISCOLA_DECK_POINTS, setBriscolaPoints, setBriscolaWinner } from '@/engine/briscola';
import { DRAW } from '@/engine/types';
import type { BriscolaEntry } from '@/engine/types';

export function BriscolaForm({ entry, onChange, participants, theme }: EntryFormProps<BriscolaEntry>) {
  const choose = (winnerId: string) => onChange(setBriscolaWinner(entry, participants, winnerId));
  return (
    <>
      <Section title="Chi ha vinto la mano?">
        <CellGrid participants={participants}>
          {({ id, name }) => (
            <Choice label={name} selected={entry.winnerId === id} theme={theme} onPress={() => choose(id)} className="min-h-[72px]" />
          )}
        </CellGrid>
        <Choice label="Pareggio" selected={entry.winnerId === DRAW} theme={theme} onPress={() => choose(DRAW)} />
      </Section>
      <Section title="Punti carte" hint={`Facoltativi, in tutto sono ${BRISCOLA_DECK_POINTS}`}>
        <Card className="p-4">
          <CellGrid participants={participants}>
            {({ id, name }) => (
              <LabeledNumber
                label={name}
                placeholder="–"
                value={entry.points[id]}
                onChange={(value) => onChange(setBriscolaPoints(entry, participants, id, value))}
              />
            )}
          </CellGrid>
        </Card>
      </Section>
    </>
  );
}
