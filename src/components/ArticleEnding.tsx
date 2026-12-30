import Link from 'next/link'

import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { type Article } from '@/lib/articles'
import { getRelatedArticles } from '@/lib/related'
import { type Locale } from '@/lib/site'

const text = {
  en: {
    next: 'Read next',
    read: 'Read article',
    intro: "I'm",
    bio: ', an engineer and entrepreneur based in New York City. I build systems that perceive, understand, and act in the world.',
    services: 'Work with me',
    rss: 'Follow by RSS',
  },
  fr: {
    next: 'À lire ensuite',
    read: "Lire l'article",
    intro: 'Je suis',
    bio: ', ingénieur et entrepreneur basé à New York. Je construis des systèmes qui perçoivent, comprennent et agissent dans le monde.',
    services: 'Travailler avec moi (en anglais)',
    rss: 'Suivre par RSS (en anglais)',
  },
}

const linkStyles =
  'font-medium text-darkLavender transition hover:text-darkLavender/80 dark:text-lavender dark:hover:text-lavender/80'

// What a reader sees after the last line of an article. It sits outside the
// article body, so it stays out of the RSS feed.
export async function ArticleEnding({
  article,
  locale,
}: {
  article: Article
  locale: Locale
}) {
  const t = text[locale]
  const related = await getRelatedArticles(article.slug, locale)

  return (
    <Container className="mt-16">
      <div className="mx-auto max-w-2xl border-t border-zinc-100 pt-10 dark:border-zinc-700/40">
        <h2 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
          {t.next}
        </h2>
        <div className="mt-8 grid gap-12 sm:grid-cols-2">
          {related.map((item) => (
            <Card key={item.slug}>
              <Card.Title as="h3" href={`/${locale}/articles/${item.slug}`}>
                {item.title}
              </Card.Title>
              <Card.Cta>{t.read}</Card.Cta>
            </Card>
          ))}
        </div>
        <div className="mt-12 border-t border-zinc-100 pt-8 text-sm dark:border-zinc-700/40">
          <p className="text-zinc-600 dark:text-zinc-400">
            {t.intro}{' '}
            <Link href="/about" className={linkStyles}>
              Dylan Bourgeois
            </Link>
            {t.bio}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/services" className={linkStyles}>
              {t.services}
            </Link>
            <a href="/feed.xml" className={linkStyles}>
              {t.rss}
            </a>
          </p>
        </div>
      </div>
    </Container>
  )
}
