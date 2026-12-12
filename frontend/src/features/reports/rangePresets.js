import { toISO } from '@/utils/dates';

// Returns [from, to] for 'month', '3m' or 'year'
export function rangePreset(kind) {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth();
  if (kind === 'month') return [toISO(new Date(y, m, 1)), toISO(new Date(y, m + 1, 0))];
  if (kind === '3m') return [toISO(new Date(y, m - 2, 1)), toISO(new Date(y, m + 1, 0))];
  return [`${y}-01-01`, `${y}-12-31`];
}
