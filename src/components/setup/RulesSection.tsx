import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';
import { Segmented } from '@/components/ui/Segmented';
import { SwitchRow } from '@/components/ui/SwitchRow';
import type { GameTheme } from '@/constants/gameTheme';
import type { GameRules } from '@/engine/games';
import type { MatchSettings } from '@/engine/types';

interface RulesProps {
  theme: GameTheme;
  settings: MatchSettings;
  onChange: (change: Partial<MatchSettings>) => void;
}

export function VariantsSection({ rules, theme, settings, onChange }: RulesProps & { rules: GameRules }) {
  if (rules.variants.length === 0) return null;
  const toggle = (id: string, active: boolean) =>
    onChange({
      variants: active ? [...settings.variants, id] : settings.variants.filter((variant) => variant !== id),
    });

  return (
    <Section title="Varianti">
      <Card>
        {rules.variants.map(({ id, label, hint }) => (
          <SwitchRow
            key={id}
            label={label}
            hint={hint}
            theme={theme}
            value={settings.variants.includes(id)}
            onChange={(active) => toggle(id, active)}
          />
        ))}
      </Card>
    </Section>
  );
}

const WINNER_OPTIONS: { value: MatchSettings['winner']; label: string }[] = [
  { value: 'highest', label: 'Più punti' },
  { value: 'lowest', label: 'Meno punti' },
];

/** Solo per la partita personalizzata: chi vince e se si viene eliminati. */
export function CustomRulesSection({ theme, settings, onChange }: RulesProps) {
  const canEliminate = settings.winner === 'lowest' && settings.target !== null;
  return (
    <Section title="Vince chi ha">
      <Segmented
        options={WINNER_OPTIONS}
        value={settings.winner}
        onChange={(winner) => onChange({ winner, elimination: winner === 'lowest' && settings.elimination })}
      />
      {canEliminate && (
        <Card>
          <SwitchRow
            label="Eliminazione"
            hint="Chi arriva al limite esce, vince l'ultimo rimasto"
            theme={theme}
            value={settings.elimination}
            onChange={(elimination) => onChange({ elimination })}
          />
        </Card>
      )}
    </Section>
  );
}
