import { CellGrid } from './CellGrid';
import { LabeledNumber } from './LabeledNumber';
import type { EntryFormProps } from './types';
import { Card } from '@/components/ui/Card';
import { Choice } from '@/components/ui/Choice';
import { Section } from '@/components/ui/Section';
import { SwitchRow } from '@/components/ui/SwitchRow';
import type { Scala40Entry } from '@/engine/types';
import { withPoints } from '@/utils/withPoints';

export function Scala40Form({ entry, onChange, participants, theme }: EntryFormProps<Scala40Entry>) {
  const { closerId, doubled, points } = entry;
  const others = participants.filter(({ id }) => id !== closerId);
  return (
    <>
      <Section title="Chi ha chiuso?">
        <CellGrid participants={participants}>
          {({ id, name }) => (
            <Choice label={name} selected={closerId === id} theme={theme} onPress={() => onChange({ ...entry, closerId: id })} />
          )}
        </CellGrid>
        <Card>
          <SwitchRow
            label="Chiusura in mano"
            hint="Gli altri pagano il doppio"
            theme={theme}
            value={doubled}
            onChange={(next) => onChange({ ...entry, doubled: next })}
          />
        </Card>
      </Section>
      {closerId && (
        <Section title="Punti rimasti in mano" hint="Jolly 25, asso 11, figure 10">
          <Card className="p-4">
            <CellGrid participants={others}>
              {({ id, name }) => (
                <LabeledNumber
                  label={name}
                  placeholder="–"
                  value={points[id]}
                  onChange={(value) => onChange({ ...entry, points: withPoints(points, id, value) })}
                />
              )}
            </CellGrid>
          </Card>
        </Section>
      )}
    </>
  );
}
