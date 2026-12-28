import { View } from 'react-native';

import type { EntryFormProps } from './types';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { NumberInput } from '@/components/ui/NumberInput';
import type { ManualEntry } from '@/engine/types';
import { withPoints } from '@/utils/withPoints';

type ManualFormProps = Pick<EntryFormProps<ManualEntry>, 'entry' | 'onChange' | 'participants'>;

export function ManualForm({ entry, onChange, participants }: ManualFormProps) {
  return (
    <Card className="gap-3 p-4">
      {participants.map(({ id, name }) => (
        <View key={id} className="flex-row items-center gap-3">
          <AppText variant="strong" numberOfLines={1} className="flex-1">
            {name}
          </AppText>
          <View className="w-44">
            <NumberInput
              signed
              label={name}
              value={entry.points[id]}
              onChange={(value) => onChange({ ...entry, points: withPoints(entry.points, id, value) })}
            />
          </View>
        </View>
      ))}
    </Card>
  );
}
