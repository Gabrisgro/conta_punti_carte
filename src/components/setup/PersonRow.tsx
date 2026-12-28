import { View } from 'react-native';

import type { PersonDraft } from './matchDraft';
import { TextField } from './TextField';
import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import type { GameTheme } from '@/constants/gameTheme';

const MAX_MEMBERS_LENGTH = 60;

interface PersonRowProps {
  index: number;
  person: PersonDraft;
  placeholder: string;
  isTeam: boolean;
  theme: GameTheme;
  onChange: (change: Partial<PersonDraft>) => void;
  onFocus: () => void;
  /** Assente se non si può scendere sotto il minimo. */
  onRemove?: () => void;
}

export function PersonRow({ index, person, placeholder, isTeam, theme, onChange, onFocus, onRemove }: PersonRowProps) {
  return (
    <View className="flex-row items-center gap-3 px-4 py-2">
      <View className={`h-9 w-9 items-center justify-center rounded-full ${theme.soft}`}>
        <AppText variant="strong" colorClass={theme.text}>
          {index + 1}
        </AppText>
      </View>
      <View className="flex-1">
        <TextField
          accessibilityLabel={`Nome di ${placeholder}`}
          value={person.name}
          placeholder={placeholder}
          autoCapitalize="words"
          onFocus={onFocus}
          onChangeText={(name) => onChange({ name })}
        />
        {isTeam && (
          <TextField
            accessibilityLabel={`Componenti di ${placeholder}`}
            value={person.members}
            placeholder="Chi ne fa parte (facoltativo)"
            maxLength={MAX_MEMBERS_LENGTH}
            autoCapitalize="words"
            className="text-sm"
            onChangeText={(members) => onChange({ members })}
          />
        )}
      </View>
      {onRemove && <IconButton icon="close" label={`Togli ${person.name || placeholder}`} onPress={onRemove} iconClass="text-muted" />}
    </View>
  );
}
