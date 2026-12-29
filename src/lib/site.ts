import { type Metadata } from 'next'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dtsbourg.me'

export const locales = ['en', 'fr'] as const

export type Locale = (typeof locales)[number]

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

// Next replaces `alternates` wholesale rather than merging it with the
// layout's, so every page that sets a canonical also needs the feed link.
export function alternates(
  canonical: string,
  languages?: Record<string, string>,
) {
  return {
    canonical,
    languages,
    types: {
      'application/rss+xml': `${siteUrl}/feed.xml`,
    },
  }
}

// Next also replaces `openGraph` wholesale, so pages that need another locale
// build the full object from here.
export function siteOpenGraph(locale: Locale): Metadata['openGraph'] {
  return {
    type: 'website',
    locale: locale === 'fr' ? 'fr_FR' : 'en_US',
    siteName: 'Dylan Bourgeois',
    images: [
      {
        url: `${siteUrl}/og/site.png`,
        width: 1200,
        height: 630,
        alt: 'Dylan Bourgeois',
      },
    ],
  }
}
