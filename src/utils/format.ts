import type { MatchSettings } from '@/engine/types';

const MINUS = '−';

export function formatNumber(value: number): string {
  const digits = Math.abs(value).toString().replace(/\B(?=(\d{3})+$)/g, '.');
  return value < 0 ? `${MINUS}${digits}` : digits;
}

export function formatDelta(value: number): string {
  return value > 0 ? `+${formatNumber(value)}` : formatNumber(value);
}

export function formatDate(timestamp: number, now = Date.now()): string {
  const date = new Date(timestamp);
  const time = date.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  const startOfToday = new Date(now).setHours(0, 0, 0, 0);
  const startOfYesterday = new Date(startOfToday).setDate(new Date(startOfToday).getDate() - 1);
  if (timestamp >= startOfToday) return `Oggi, ${time}`;
  if (timestamp >= startOfYesterday) return `Ieri, ${time}`;
  return date.toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function joinNames(names: string[]): string {
  if (names.length < 2) return names.join('');
  return `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`;
}

export function describeSettings({ target, elimination, winner }: MatchSettings, unit: string): string {
  if (target === null) return winner === 'highest' ? 'Senza limite' : 'Senza limite, vince chi ha meno punti';
  if (elimination) return `Fuori chi arriva a ${formatNumber(target)} ${unit}`;
  if (winner === 'lowest') return `Fino a ${formatNumber(target)} ${unit}, vince chi ne ha meno`;
  return `Vince chi arriva a ${formatNumber(target)} ${unit}`;
}
