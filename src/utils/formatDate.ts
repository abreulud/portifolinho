import { localeCodes, type Locale } from '@/i18n/messages'

// Aceita 'AAAA-MM-DD' (17 jun 2026) ou só 'AAAA-MM' (jul 2026).
export function formatShortDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  const date = new Date(year, month - 1, day || 1)

  const parts = new Intl.DateTimeFormat(localeCodes[locale], {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).formatToParts(date)

  const part = (type: string) =>
    parts.find((item) => item.type === type)?.value.replace('.', '') ?? ''

  const monthYear = `${part('month')} ${part('year')}`
  return day ? `${part('day')} ${monthYear}` : monthYear
}
