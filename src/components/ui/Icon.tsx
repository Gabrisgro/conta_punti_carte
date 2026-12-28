import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { cssInterop } from 'nativewind';
import type { ComponentProps } from 'react';

cssInterop(MaterialCommunityIcons, {
  className: { target: 'style', nativeStyleToProp: { color: true } },
});

export type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

interface IconProps {
  name: IconName;
  size?: number;
  /** Classe del colore, es. `text-ink`. */
  className?: string;
}

/** Sempre decorativa: il significato va nell'etichetta di chi la contiene. */
export function Icon({ name, size = 22, className = 'text-ink' }: IconProps) {
  return (
    <MaterialCommunityIcons
      name={name}
      size={size}
      className={className}
      aria-hidden
      importantForAccessibility="no"
      accessibilityElementsHidden
    />
  );
}
