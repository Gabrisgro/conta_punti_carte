import { useState } from 'react';
import { View } from 'react-native';

import { Choice } from '@/components/ui/Choice';
import { NumberInput } from '@/components/ui/NumberInput';
import { Section } from '@/components/ui/Section';
import type { GameTheme } from '@/constants/gameTheme';
import type { GameRules } from '@/engine/games';
import type { MatchSettings } from '@/engine/types';
import { describeSettings, formatNumber } from '@/utils/format';

interface TargetSectionProps {
  rules: GameRules;
  theme: GameTheme;
  settings: MatchSettings;
  onChange: (change: Partial<MatchSettings>) => void;
}

export function TargetSection({ rules, theme, settings, onChange }: TargetSectionProps) {
  const [customOpen, setCustomOpen] = useState(false);
  const { target } = settings;

  const choose = (next: number | null) => {
    setCustomOpen(false);
    onChange({ target: next });
  };

  return (
    <Section title="Fine partita" hint={describeSettings(settings, rules.targetUnit)}>
      <View className="flex-row flex-wrap gap-2">
        {rules.targetOptions.map((option) => (
          <Choice
            key={option}
            label={formatNumber(option)}
            selected={!customOpen && target === option}
            theme={theme}
            onPress={() => choose(option)}
          />
        ))}
        <Choice label="Altro" selected={customOpen} theme={theme} onPress={() => setCustomOpen(true)} />
        {rules.allowNoTarget && (
          <Choice label="Senza limite" selected={!customOpen && target === null} theme={theme} onPress={() => choose(null)} />
        )}
      </View>
      {customOpen && (
        <NumberInput
          autoFocus
          label={`Limite in ${rules.targetUnit}`}
          value={target || undefined}
          onChange={(value) => onChange({ target: value ?? 0 })}
        />
      )}
    </Section>
  );
}
