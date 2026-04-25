export function formatPriceKZT(amount: number): string {
  return new Intl.NumberFormat('ru-RU').format(amount) + ' ₸';
}

export function formatPriceUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(dateStr: string, locale: string): string {
  const date = new Date(dateStr);
  const localeMap: Record<string, string> = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-US' };
  return date.toLocaleDateString(localeMap[locale] || 'ru-RU', { day: 'numeric', month: 'long' });
}

export function formatDateRange(start: string, end: string, locale: string): string {
  return `${formatDate(start, locale)} — ${formatDate(end, locale)}`;
}

export function getMonthFromDate(dateStr: string): number {
  return new Date(dateStr).getMonth() + 1;
}
