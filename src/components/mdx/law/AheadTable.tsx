'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { aheadFindings, type Finding, type Kind } from './aheadFindings'
import { aheadFindingsFr } from './aheadFindings.fr'
import { Frame, PageButton, tone } from './shared'

const PAGE = 7

const kinds: Record<Kind, { dot: string; dim: string }> = {
  ahead: {
    dot: 'bg-turquoise dark:bg-aqua',
    dim: 'bg-turquoise/25 dark:bg-aqua/25',
  },
  kept: {
    dot: 'bg-amber-600 dark:bg-amber-300',
    dim: 'bg-amber-600/25 dark:bg-amber-300/25',
  },
  orphan: {
    dot: 'bg-darkLavender dark:bg-lavender',
    dim: 'bg-darkLavender/25 dark:bg-lavender/25',
  },
}

const order: Kind[] = ['ahead', 'kept', 'orphan']
const count = (k: Kind) => aheadFindings.filter((f) => f.kind === k).length

// Quotes mark differences inline: [-words-] are missing from the text they
// point to, {+words+} are what that text says instead.
function Marked({ text }: { text: string }) {
  let parts = text.split(/(\[-.+?-\]|\{\+.+?\+\})/)
  return (
    <>
      {parts.map((part, k) =>
        part.startsWith('[-') ? (
          <del
            key={k}
            className="line-through decoration-amber-600 decoration-2 dark:decoration-amber-300"
          >
            {part.slice(2, -2)}
          </del>
        ) : part.startsWith('{+') ? (
          <ins
            key={k}
            className="rounded-xs bg-amber-500/15 no-underline dark:bg-amber-300/20"
          >
            {part.slice(2, -2)}
          </ins>
        ) : (
          part
        ),
      )}
    </>
  )
}

function ArticleLink({ id, children }: { id: string; children: string }) {
  return (
    <a
      href={`https://www.legifrance.gouv.fr/codes/article_lc/${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="text-turquoise underline underline-offset-2 dark:text-aqua"
    >
      {children}
    </a>
  )
}

const text = {
  en: {
    title: 'Every finding in this post.',
    caption:
      'Choose a row to read the text. Struck words are missing from the text they point to, and shaded words are what it says instead. The year is when the fault began, or begins.',
    kinds: {
      ahead: 'Not yet in force',
      kept: 'Repeated in a rewrite',
      orphan: 'Statute repealed in 2026',
    },
    some: (shown: number, total: number) => `${shown} of ${total} findings`,
    every: (total: number) => `${total} findings, by kind`,
    filter: 'Filter by kind',
    all: 'Show all',
    of: 'of',
    previous: 'Previous page',
    next: 'Next page',
  },
  fr: {
    title: 'Toutes les anomalies de cet article.',
    caption:
      'Choisissez une ligne pour lire le texte. Les mots barrés sont absents du texte qu’ils visent, et les mots surlignés sont ceux qu’il contient à la place. L’année est celle où le défaut est apparu, ou apparaîtra.',
    kinds: {
      ahead: 'Pas encore en vigueur',
      kept: 'Reconduite dans une réécriture',
      orphan: 'Loi abrogée en 2026',
    },
    some: (shown: number, total: number) => `${shown} anomalies sur ${total}`,
    every: (total: number) => `${total} anomalies, par type`,
    filter: 'Filtrer par type',
    all: 'Tout afficher',
    of: 'sur',
    previous: 'Page précédente',
    next: 'Page suivante',
  },
}

// The French words around the quotes; the quotes are the law's own.
function inFrench(f: Finding): Finding {
  let fr = aheadFindingsFr[f.key]
  return {
    ...f,
    rule: fr.rule,
    where: fr.where,
    note: fr.note,
    quotes: f.quotes.map((q, i) => ({
      ...q,
      label: fr.labels[i] ?? q.label,
      text: q.fr ? q.text : fr.repealed!,
    })),
    links: f.links.map((l) => ({
      ...l,
      label: l.label.replace('Agreement', 'Convention'),
    })),
  }
}

const findingsFr = aheadFindings.map(inFrench)

export default function AheadTable({ locale = 'en' }: { locale?: Locale }) {
  let t = text[locale]
  let all = locale === 'fr' ? findingsFr : aheadFindings
  let [filter, setFilter] = useState<Kind | null>(null)
  let [page, setPage] = useState(0)
  let [open, setOpen] = useState<string | null>(null)

  let shown = all.filter((f) => !filter || f.kind === filter)
  let pages = Math.ceil(shown.length / PAGE)
  let rows = shown.slice(page * PAGE, page * PAGE + PAGE)
  // One row is always open: the one chosen, or else the first on the page.
  let current = rows.some((f) => f.key === open) ? open : rows[0]?.key

  function choose(next: Kind | null) {
    setFilter(next === filter ? null : next)
    setPage(0)
  }

  function turn(next: number) {
    setPage(next)
  }

  return (
    <Frame title={t.title} caption={t.caption}>
      <div className="flex items-baseline justify-between gap-4">
        <p className={clsx('text-sm font-semibold', tone.ink)}>
          {filter ? t.some(shown.length, all.length) : t.every(all.length)}
        </p>
        {filter && (
          <button
            type="button"
            onClick={() => choose(null)}
            className="text-xs font-medium text-turquoise hover:underline dark:text-aqua"
          >
            {t.all}
          </button>
        )}
      </div>

      <div className="mt-3 flex h-2.5 gap-0.5" aria-hidden="true">
        {order.map((k) => (
          <button
            key={k}
            type="button"
            tabIndex={-1}
            onClick={() => choose(k)}
            className={clsx(
              'h-full rounded-[3px] transition-colors motion-reduce:transition-none',
              !filter || filter === k ? kinds[k].dot : kinds[k].dim,
            )}
            style={{ flexGrow: count(k), flexBasis: 0 }}
          />
        ))}
      </div>

      <div
        className="mt-3 flex flex-wrap gap-1"
        role="group"
        aria-label={t.filter}
      >
        {order.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={filter === k}
            onClick={() => choose(k)}
            className={clsx(
              '-ml-1 flex items-center gap-1.5 rounded-full px-2 py-0.5 text-left text-xs transition-colors motion-reduce:transition-none',
              filter === k
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
            )}
          >
            <span
              className={clsx('size-2 flex-none rounded-full', kinds[k].dot)}
            />
            {t.kinds[k]}
            <span className={clsx('tabular-nums', tone.faint)}>{count(k)}</span>
          </button>
        ))}
      </div>

      <ul className="mt-6 min-h-138 divide-y divide-zinc-100 border-y border-zinc-100 sm:min-h-228 dark:divide-zinc-800 dark:border-zinc-800">
        {rows.map((f) => {
          let expanded = current === f.key
          return (
            <li key={f.key}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(f.key)}
                className="group flex w-full items-start gap-3 py-3.5 text-left"
              >
                <span
                  className={clsx(
                    'mt-1.5 size-2 flex-none rounded-full',
                    kinds[f.kind].dot,
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={clsx(
                      'block text-sm font-medium group-hover:underline group-hover:decoration-zinc-300 group-hover:underline-offset-4 dark:group-hover:decoration-zinc-600',
                      tone.ink,
                    )}
                  >
                    {f.rule}
                  </span>
                  <span className={clsx('mt-0.5 block text-xs', tone.faint)}>
                    {f.where}
                  </span>
                </span>
                <span
                  className={clsx(
                    'shrink-0 text-right text-sm tabular-nums',
                    tone.soft,
                  )}
                >
                  {f.year}
                </span>
                <span
                  className={clsx(
                    'w-3 shrink-0 text-center text-sm transition-transform motion-reduce:transition-none',
                    tone.faint,
                    expanded && 'rotate-90',
                  )}
                  aria-hidden="true"
                >
                  ›
                </span>
              </button>
              {expanded && (
                <div className="pb-4 sm:px-5">
                  <dl className="space-y-3 rounded-lg bg-zinc-50 px-4 py-3 text-sm leading-6 dark:bg-zinc-800/50">
                    {f.quotes.map((q) => (
                      <div key={q.label}>
                        <dt className={clsx('text-xs', tone.faint)}>
                          {q.label}
                        </dt>
                        <dd
                          lang={q.fr ? 'fr' : undefined}
                          className={clsx('mt-0.5', tone.ink)}
                        >
                          <Marked text={q.text} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  {f.note && (
                    <p className={clsx('mt-3 px-4 text-sm', tone.soft)}>
                      {f.note}
                    </p>
                  )}
                  <p className={clsx('mt-2 px-4 text-xs', tone.faint)}>
                    {f.links.map((l, i) => (
                      <span key={l.id}>
                        {i > 0 && ' · '}
                        <ArticleLink id={l.id}>{l.label}</ArticleLink>
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p className={clsx('text-xs tabular-nums', tone.faint)}>
          {page * PAGE + 1}–{Math.min(shown.length, page * PAGE + PAGE)} {t.of}{' '}
          {shown.length}
        </p>
        {pages > 1 && (
          <div className="flex items-center gap-3">
            <PageButton
              label={t.previous}
              disabled={page === 0}
              onClick={() => turn(page - 1)}
            >
              ‹
            </PageButton>
            <PageButton
              label={t.next}
              disabled={page >= pages - 1}
              onClick={() => turn(page + 1)}
            >
              ›
            </PageButton>
          </div>
        )}
      </div>
    </Frame>
  )
}
