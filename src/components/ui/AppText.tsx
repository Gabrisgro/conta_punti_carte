import { Text } from 'react-native';
import type { TextProps } from 'react-native';

const VARIANTS = {
  /** Senza misura: la sceglie chi lo usa, in base alle cifre. */
  display: 'font-bold',
  total: 'text-3xl font-bold',
  title: 'text-3xl font-bold',
  heading: 'text-lg font-semibold',
  body: 'text-base',
  strong: 'text-base font-semibold',
  caption: 'text-sm',
  small: 'text-xs',
} as const;

const TONES = {
  ink: 'text-ink',
  muted: 'text-muted',
  inverse: 'text-canvas',
  danger: 'text-danger',
} as const;

interface AppTextProps extends TextProps {
  variant?: keyof typeof VARIANTS;
  tone?: keyof typeof TONES;
  /** Colore del gioco, al posto di `tone`. */
  colorClass?: string;
}

export function AppText({ variant = 'body', tone = 'ink', colorClass, className = '', ...props }: AppTextProps) {
  return <Text className={`${VARIANTS[variant]} ${colorClass ?? TONES[tone]} ${className}`} {...props} />;
}
