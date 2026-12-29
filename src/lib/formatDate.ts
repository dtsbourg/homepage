import { type Locale } from '@/lib/site'

export function formatDate(dateString: string, locale: Locale = 'en') {
  return new Date(`${dateString}T00:00:00Z`).toLocaleDateString(
    locale === 'fr' ? 'fr-FR' : 'en-US',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    },
  )
}
