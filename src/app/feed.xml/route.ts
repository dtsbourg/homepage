import { Feed } from 'feed'
import { fromHtml } from 'hast-util-from-html'
import { select } from 'hast-util-select'
import { toHtml } from 'hast-util-to-html'
import { visit } from 'unist-util-visit'

import { getAllArticles } from '@/lib/articles'
import { siteUrl } from '@/lib/site'

// Articles render through client components (ArticleLayout, interactive MDX
// widgets), so the feed reuses the rendered page HTML instead of rendering
// the MDX itself.
async function getArticleHtml(url: string, publicUrl: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) })

  if (!response.ok) {
    throw new Error(`${response.status} fetching ${url}`)
  }

  const content = select(
    'article [data-mdx-content]',
    fromHtml(await response.text()),
  )

  if (!content) {
    throw new Error(`No article content in ${url}`)
  }

  // Feed readers resolve relative URLs inconsistently, so make them absolute.
  visit(content, 'element', ({ properties }) => {
    for (const attr of ['src', 'href']) {
      const value = properties[attr]
      if (typeof value === 'string' && /^[/#]/.test(value)) {
        properties[attr] = new URL(value, publicUrl).toString()
      }
    }
    delete properties.srcSet
  })

  return toHtml(content.children)
}

export async function GET(req: Request) {
  let author = {
    name: 'Dylan Bourgeois',
    email: 'contact@dtsbourg.me',
  }

  let feed = new Feed({
    title: author.name,
    description: 'Crafting artificially intelligent minds.',
    author,
    id: siteUrl,
    link: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: {
      rss2: `${siteUrl}/feed.xml`,
    },
  })

  // In production, never let the request's Host header pick what gets fetched
  // and cached. Previews and local runs read their own pages.
  const origin = process.env.VERCEL_ENV === 'production' ? siteUrl : req.url
  const articles = await getAllArticles('en')

  const items = await Promise.all(
    articles.map(async (article) => {
      const path = `/en/articles/${article.slug}`
      let content: string | null = null

      try {
        content = await getArticleHtml(
          String(new URL(path, origin)),
          `${siteUrl}${path}`,
        )
      } catch (error) {
        console.error(`Feed: falling back to description for ${path}`, error)
      }

      return {
        title: article.title,
        id: `${siteUrl}${path}`,
        link: `${siteUrl}${path}`,
        description: article.description,
        content: content ?? article.description,
        author: [author],
        contributor: [author],
        date: new Date(article.date),
      }
    }),
  )

  for (const item of items) {
    feed.addItem(item)
  }

  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml',
      'cache-control': 's-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
