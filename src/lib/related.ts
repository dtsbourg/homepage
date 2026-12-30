import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { type Locale } from '@/lib/site'

// Hand-picked, best match first. The first two that exist in the reader's
// language are shown, topped up with the most recent articles if needed.
const related: Record<string, string[]> = {
  'predictions-physical-ai-2027': [
    'predictions-embodied-ai-review',
    'skin-in-the-game-vertical-ai',
    'installed-not-trained',
  ],
  'predictions-embodied-ai-review': [
    'predictions-embodied-ai',
    'impedance-mismatch-automation',
  ],
  'predictions-embodied-ai': [
    'predictions-embodied-ai-review',
    'impedance-mismatch-automation',
  ],
  'impedance-mismatch-automation': [
    'predictions-embodied-ai-review',
    'skin-in-the-game-vertical-ai',
  ],
  'checked-not-compiled': ['find-and-replace', 'before-it-starts'],
  'find-and-replace': ['before-it-starts', 'checked-not-compiled'],
  'before-it-starts': ['checked-not-compiled', 'find-and-replace'],
  'installed-not-trained': ['classifiers-used-to-be-homework', 'post-training'],
  'classifiers-used-to-be-homework': [
    'installed-not-trained',
    'arena-benchmark',
  ],
  'swarm-riders-tax': ['creativity-hivemind', 'anatomy-of-a-protocol-prompt'],
  'anatomy-of-a-protocol-prompt': ['swarm-riders-tax', 'new-ai-playbook'],
  'nobody-voted-on-this': ['new-ai-playbook', 'swarm-riders-tax'],
  'skin-in-the-game-vertical-ai': [
    'new-ai-playbook',
    'impedance-mismatch-automation',
  ],
  'new-ai-playbook': ['skin-in-the-game-vertical-ai', 'nobody-voted-on-this'],
  moltbook: ['swarm-riders-tax', 'creativity-hivemind'],
  'creativity-hivemind': ['swarm-riders-tax', 'lartiste-algorithme'],
  'eu-ai-hyperscale': ['propriete-intellectuelle', 'checked-not-compiled'],
  'arena-benchmark': ['predictions-embodied-ai-review', 'post-training'],
  'teaching-machines-think': [
    'post-training',
    'arena-benchmark',
    'la-guerre-des-mots',
    'vallee-etrange',
  ],
  'post-training': ['teaching-machines-think', 'installed-not-trained'],
  'mcp-explained-again': ['sensor-illusion', 'new-ai-playbook'],
  'sensor-illusion': ['mcp-explained-again', 'anatomy-of-a-protocol-prompt'],
  'stepping-away-from-claryo': [
    'impedance-mismatch-automation',
    'predictions-embodied-ai-review',
    'teaching-machines-think',
    'vallee-etrange',
  ],
  'la-guerre-des-mots': ['teaching-machines-think', 'vallee-etrange'],
  'propriete-intellectuelle': [
    'lartiste-algorithme',
    'eu-ai-hyperscale',
    'la-guerre-des-mots',
  ],
  'lartiste-algorithme': [
    'creativity-hivemind',
    'propriete-intellectuelle',
    'vallee-etrange',
  ],
  'vallee-etrange': [
    'predictions-embodied-ai-review',
    'lartiste-algorithme',
    'teaching-machines-think',
  ],
  'semi-supervised-classification-gcn': [
    'data-jam-days',
    'installed-not-trained',
  ],
  'selection-bias-oped': ['data-jam-days', 'creativity-hivemind'],
  'pose-sketching-2': ['pose-sketching-1', 'predictions-embodied-ai-review'],
  'pose-sketching-1': ['pose-sketching-2', 'predictions-embodied-ai-review'],
  'data-jam-days': ['selection-bias-oped', 'arena-benchmark'],
  'starry-nights': ['lartiste-algorithme', 'creativity-hivemind'],
  'clickbait-eleven-dimensions': ['selection-bias-oped', 'arena-benchmark'],
}

export async function getRelatedArticles(
  slug: string,
  locale: Locale,
): Promise<ArticleWithSlug[]> {
  const articles = await getAllArticles(locale)
  const picks = (related[slug] ?? []).flatMap(
    (pick) => articles.find((article) => article.slug === pick) ?? [],
  )
  const recent = articles.filter(
    (article) => article.slug !== slug && !picks.includes(article),
  )

  return [...picks, ...recent].slice(0, 2)
}
