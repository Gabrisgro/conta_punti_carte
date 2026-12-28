import { TextInput } from 'react-native';
import type { TextInputProps } from 'react-native';

const MAX_NAME_LENGTH = 24;

export function TextField({ className = '', ...props }: TextInputProps) {
  return (
    <TextInput
      maxLength={MAX_NAME_LENGTH}
      autoCorrect={false}
      returnKeyType="done"
      className={`min-h-[44px] text-base text-ink placeholder:text-muted ${className}`}
      {...props}
    />
  );
}
