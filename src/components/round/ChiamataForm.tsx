import { View } from 'react-native';

import { CellGrid } from './CellGrid';
import type { EntryFormProps } from './types';
import { Card } from '@/components/ui/Card';
import { Choice } from '@/components/ui/Choice';
import { Section } from '@/components/ui/Section';
import { SwitchRow } from '@/components/ui/SwitchRow';
import type { ChiamataEntry } from '@/engine/types';

const BIDS = [
  { value: 1, label: '61–70' },
  { value: 2, label: '71–80 (×2)' },
  { value: 3, label: '81–90 (×3)' },
  { value: 4, label: '91–100 (×4)' },
  { value: 5, label: 'Oltre 100 (×5)' },
];

function changeCaller(entry: ChiamataEntry, callerId: string): ChiamataEntry {
  const wasSolo = entry.partnerId !== null && entry.partnerId === entry.callerId;
  if (wasSolo) return { ...entry, callerId, partnerId: callerId };
  return { ...entry, callerId, partnerId: entry.partnerId === callerId ? null : entry.partnerId };
}

export function ChiamataForm({ entry, onChange, participants, theme }: EntryFormProps<ChiamataEntry>) {
  const { callerId, partnerId, won, bid, capot } = entry;
  const partners = participants.filter(({ id }) => id !== callerId);
  return (
    <>
      <Section title="Chi ha chiamato?">
        <CellGrid participants={participants}>
          {({ id, name }) => (
            <Choice label={name} selected={callerId === id} theme={theme} onPress={() => onChange(changeCaller(entry, id))} />
          )}
        </CellGrid>
      </Section>
      {callerId && (
        <Section title="Chi era il socio?">
          <CellGrid participants={partners}>
            {({ id, name }) => (
              <Choice label={name} selected={partnerId === id} theme={theme} onPress={() => onChange({ ...entry, partnerId: id })} />
            )}
          </CellGrid>
          <Choice
            label="Nessuno, ha giocato da solo"
            selected={partnerId === callerId}
            theme={theme}
            onPress={() => onChange({ ...entry, partnerId: callerId })}
          />
        </Section>
      )}
      <Section title="Il chiamante ha…">
        <View className="flex-row gap-2">
          <Choice label="Vinto" className="flex-1" selected={won === true} theme={theme} onPress={() => onChange({ ...entry, won: true })} />
          <Choice label="Perso" className="flex-1" selected={won === false} theme={theme} onPress={() => onChange({ ...entry, won: false })} />
        </View>
      </Section>
      <Section title="Punti chiamati" hint="Sopra i 70 la mano vale di più">
        <View className="flex-row flex-wrap gap-2">
          {BIDS.map(({ value, label }) => (
            <Choice key={value} label={label} selected={bid === value} theme={theme} onPress={() => onChange({ ...entry, bid: value })} />
          ))}
        </View>
        <Card>
          <SwitchRow
            label="Cappotto"
            hint="Tutte le prese a una sola parte: punti doppi"
            theme={theme}
            value={capot}
            onChange={(next) => onChange({ ...entry, capot: next })}
          />
        </Card>
      </Section>
    </>
  );
}
