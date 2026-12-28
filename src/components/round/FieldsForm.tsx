import { View } from 'react-native';

import { CellGrid } from './CellGrid';
import { LabeledNumber } from './LabeledNumber';
import { Stepper } from './Stepper';
import type { EntryFormProps, FieldsFormContext } from './types';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Choice } from '@/components/ui/Choice';
import { getFields, setFieldValue, stepCounter } from '@/engine/fields';
import type { ScoreField } from '@/engine/fields';
import type { FieldsEntry, Participant } from '@/engine/types';
import { formatDelta } from '@/utils/format';

/** Con due partecipanti etichetta e scelte stanno sulla stessa riga. */
const INLINE_PARTICIPANTS = 2;

type FieldsFormProps = EntryFormProps<FieldsEntry> & FieldsFormContext;

export function FieldsForm({ entry, onChange, participants, theme, gameId, variants }: FieldsFormProps) {
  return (
    <Card className="gap-5 p-4">
      {getFields(gameId, variants).map((field) => (
        <FieldRow
          key={field.key}
          field={field}
          participants={participants}
          theme={theme}
          valueOf={(id) => entry.values[field.key]?.[id] ?? 0}
          setValue={(id, value) => onChange({ ...entry, values: setFieldValue(field, entry.values, id, value) })}
        />
      ))}
    </Card>
  );
}

function fieldHint({ type, points, hint }: ScoreField): string | undefined {
  if (type === 'number' || Math.abs(points) === 1) return hint;
  return `${formatDelta(points)}${type === 'counter' ? ' l’uno' : ''}`;
}

interface FieldRowProps {
  field: ScoreField;
  participants: Participant[];
  theme: EntryFormProps<FieldsEntry>['theme'];
  valueOf: (id: string) => number;
  setValue: (id: string, value: number) => void;
}

function FieldRow({ field, participants, theme, valueOf, setValue }: FieldRowProps) {
  const isChoice = field.type === 'single' || field.type === 'flag';
  const inline = isChoice && participants.length === INLINE_PARTICIPANTS;
  const hint = fieldHint(field);

  const renderCell = ({ id, name }: Participant) => {
    const value = valueOf(id);
    if (isChoice) {
      return <Choice label={name} selected={value > 0} theme={theme} onPress={() => setValue(id, value > 0 ? 0 : 1)} />;
    }
    if (field.type === 'number') {
      return <LabeledNumber label={name} value={value || undefined} onChange={(next) => setValue(id, next ?? 0)} />;
    }
    return (
      <Stepper
        name={name}
        label={field.label}
        value={value}
        canIncrease={field.max === undefined || value < field.max}
        onStep={(direction) => setValue(id, stepCounter(field, value, direction))}
      />
    );
  };

  return (
    <View className={inline ? 'flex-row items-center gap-3' : 'gap-2'}>
      <View className={inline ? 'w-24' : 'flex-row items-baseline justify-between gap-3'}>
        <AppText variant="strong">{field.label}</AppText>
        {hint && (
          <AppText variant="small" tone="muted">
            {hint}
          </AppText>
        )}
      </View>
      <View className={inline ? 'flex-1' : ''}>
        <CellGrid participants={participants}>{renderCell}</CellGrid>
      </View>
    </View>
  );
}
