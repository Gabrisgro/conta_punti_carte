import { Pressable } from 'react-native';

import { Icon } from './Icon';
import type { IconName } from './Icon';

interface IconButtonProps {
  icon: IconName;
  /** Letto dagli screen reader. */
  label: string;
  onPress: () => void;
  disabled?: boolean;
  filled?: boolean;
  iconClass?: string;
}

export function IconButton({ icon, label, onPress, disabled, filled, iconClass }: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`h-11 w-11 items-center justify-center rounded-full active:opacity-60 ${filled ? 'bg-sunken' : ''} ${disabled ? 'opacity-30' : ''}`}>
      <Icon name={icon} className={iconClass} />
    </Pressable>
  );
}
