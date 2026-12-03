import { notFound } from 'next/navigation'

import { getAllArticles } from '@/lib/articles'
import { isLocale, locales } from '@/lib/site'
import { ogCard } from '@/lib/og-card'

type Props = {
  params: Promise<{
    locale: string
    slug: string
  }>
}

export async function generateStaticParams() {
  const params = []

  for (const locale of locales) {
    for (const article of await getAllArticles(locale)) {
      params.push({ locale, slug: article.slug })
    }
  }

  return params
}

export const dynamicParams = false

export async function GET(_request: Request, { params }: Props) {
  const { locale, slug } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const article = (await getAllArticles(locale)).find((a) => a.slug === slug)

  if (!article) {
    notFound()
  }

  return ogCard({
    title: article.title,
    subtitle: article.description,
  })
}
