import { clsx } from 'clsx';

export function cn(...values: Array<string | false | null | undefined>) {
  return clsx(values);
}

export function formatDate(value?: string | Date | null) {
  if (!value) return '-';
  const date = typeof value === 'string' ? new Date(value) : value;
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatDateRange(start?: string | Date | null, end?: string | Date | null) {
  const startText = formatDate(start);
  const endText = formatDate(end);

  if (startText === '-' && endText === '-') return '-';
  if (startText === '-') return endText;
  if (endText === '-') return startText;
  return `${startText} - ${endText}`;
}

export function formatMonth(value: string) {
  const date = new Date(`${value}-01`);
  return new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    month: 'short',
  }).format(date);
}

export function formatCurrency(value?: number | null, currency = 'THB') {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '-';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function slugifyLabel(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
