// Keep machine-readable dates valid for sorting, RSS, and <time> elements.
export function toISODate(date: string): string {
  return date.replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3')
}

export function formatListDate(date: string): string {
  return toISODate(date).replace(/^(\d{4})-(\d{2})-(\d{2})$/, '$1$2$3')
}
