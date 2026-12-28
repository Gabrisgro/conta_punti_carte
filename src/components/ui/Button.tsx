import { Pressable } from 'react-native';

import { AppText } from './AppText';
import { Icon } from './Icon';
import type { IconName } from './Icon';

const VARIANTS = {
  primary: { box: 'bg-ink', text: 'text-canvas' },
  secondary: { box: 'bg-surface border border-line', text: 'text-ink' },
  danger: { box: 'bg-surface border border-line', text: 'text-danger' },
} as const;

interface ButtonProps {
  label: string;
  onPress: () => void;
  icon?: IconName;
  variant?: keyof typeof VARIANTS;
  disabled?: boolean;
  className?: string;
}

export function Button({ label, onPress, icon, variant = 'primary', disabled, className = '' }: ButtonProps) {
  const style = VARIANTS[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`min-h-[52px] flex-row items-center justify-center gap-2 rounded-2xl px-5 active:opacity-70 ${style.box} ${disabled ? 'opacity-40' : ''} ${className}`}>
      {icon && <Icon name={icon} size={20} className={style.text} />}
      <AppText variant="strong" colorClass={style.text}>
        {label}
      </AppText>
    </Pressable>
  );
}
