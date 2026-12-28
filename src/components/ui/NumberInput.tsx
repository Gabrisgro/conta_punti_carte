import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { IconButton } from './IconButton';

const MAX_DIGITS = 5;

interface NumberInputProps {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  /** Letto dagli screen reader. */
  label: string;
  /** Aggiunge il tasto ±: i tastierini numerici non hanno il meno. */
  signed?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
}

export function NumberInput({ value, onChange, label, signed, placeholder = '0', autoFocus }: NumberInputProps) {
  // Il segno si può scegliere prima di scrivere le cifre.
  const [negativeDraft, setNegativeDraft] = useState(false);
  const negative = value ? value < 0 : negativeDraft;
  const digits = value === undefined ? '' : Math.abs(value).toString();

  const changeDigits = (text: string) => {
    const clean = text.replace(/\D/g, '').slice(0, MAX_DIGITS);
    if (clean === '') return onChange(undefined);
    const amount = Number(clean);
    onChange(negative && amount !== 0 ? -amount : amount);
  };

  const flipSign = () => {
    setNegativeDraft(!negative);
    if (value) onChange(-value);
  };

  return (
    <View className="flex-row items-center gap-1">
      {signed && <IconButton icon="plus-minus-variant" label={`Cambia segno, ${label}`} onPress={flipSign} filled />}
      <TextInput
        accessibilityLabel={label}
        value={negative ? `−${digits}` : digits}
        onChangeText={changeDigits}
        placeholder={placeholder}
        keyboardType="number-pad"
        autoFocus={autoFocus}
        selectTextOnFocus
        className="h-12 min-w-[88px] flex-1 rounded-2xl bg-sunken px-3 text-center text-xl font-semibold text-ink placeholder:text-muted"
      />
    </View>
  );
}
