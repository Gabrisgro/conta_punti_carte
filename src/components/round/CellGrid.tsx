import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { Participant } from '@/engine/types';

interface CellGridProps {
  participants: Participant[];
  children: (participant: Participant) => ReactNode;
}

/** Una cella per partecipante, due per riga. */
export function CellGrid({ participants, children }: CellGridProps) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {participants.map((participant) => (
        <View key={participant.id} className="min-w-[45%] flex-1">
          {children(participant)}
        </View>
      ))}
    </View>
  );
}
