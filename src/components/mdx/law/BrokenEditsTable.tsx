'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { brokenEdits, type Place } from './brokenEdits'
import { brokenEditRulesFr } from './brokenEdits.fr'
import { Frame, PageButton, tone } from './shared'

const PAGE = 7

const places: Record<Place, { label: string; dot: string; dim: string }> = {
  mayotte: {
    label: 'Mayotte',
    dot: 'bg-turquoise dark:bg-aqua',
    dim: 'bg-turquoise/25 dark:bg-aqua/25',
  },
  spm: {
    label: 'Saint-Pierre-et-Miquelon',
    dot: 'bg-amber-600 dark:bg-amber-300',
    dim: 'bg-amber-600/25 dark:bg-amber-300/25',
  },
  antilles: {
    label: 'Guadeloupe, Guyane, Martinique, La Réunion',
    dot: 'bg-darkLavender dark:bg-lavender',
    dim: 'bg-darkLavender/25 dark:bg-lavender/25',
  },
  islands: {
    label: 'Saint-Barthélemy, Saint-Martin',
    dot: 'bg-zinc-400 dark:bg-zinc-500',
    dim: 'bg-zinc-400/30 dark:bg-zinc-500/30',
  },
}

const order: Place[] = ['mayotte', 'spm', 'antilles', 'islands']
const count = (p: Place) => brokenEdits.filter((e) => e.group === p).length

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
    title: 'Every edit in the count.',
    caption:
      'Open one to see the words it looks for. The year is when those words left the national text.',
    some: (shown: number, total: number) => `${shown} of ${total} edits`,
    every: (total: number) => `${total} edits, by where they apply`,
    filter: 'Filter by territory',
    never: 'Never in force',
    find: 'Find',
    remove: 'Delete',
    replace: 'Replace',
    edits: 'edits',
    rule: (rule: string) => rule,
    all: 'Show all',
    of: 'of',
    previous: 'Previous page',
    next: 'Next page',
  },
  fr: {
    title: 'Toutes les modifications comptées.',
    caption:
      'Ouvrez-en une pour voir les mots qu’elle cherche. L’année est celle où ces mots ont quitté le texte national.',
    some: (shown: number, total: number) =>
      `${shown} modifications sur ${total}`,
    every: (total: number) =>
      `${total} modifications, par territoire d’application`,
    filter: 'Filtrer par territoire',
    never: 'Jamais en vigueur',
    find: 'Chercher',
    remove: 'Supprimer',
    replace: 'Remplacer',
    edits: 'modifie',
    rule: (rule: string) => brokenEditRulesFr[rule] ?? rule,
    all: 'Tout afficher',
    of: 'sur',
    previous: 'Page précédente',
    next: 'Page suivante',
  },
}

export default function BrokenEditsTable({
  locale = 'en',
}: {
  locale?: Locale
}) {
  let t = text[locale]
  let [filter, setFilter] = useState<Place | null>(null)
  let [page, setPage] = useState(0)
  let [open, setOpen] = useState<string | null>(null)

  let shown = brokenEdits.filter((e) => !filter || e.group === filter)
  let pages = Math.ceil(shown.length / PAGE)
  let rows = shown.slice(page * PAGE, page * PAGE + PAGE)

  function choose(next: Place | null) {
    setFilter(next === filter ? null : next)
    setPage(0)
    setOpen(null)
  }

  function turn(next: number) {
    setPage(next)
    setOpen(null)
  }

  return (
    <Frame title={t.title} caption={t.caption}>
      <div className="flex items-baseline justify-between gap-4">
        <p className={clsx('text-sm font-semibold', tone.ink)}>
          {filter
            ? t.some(shown.length, brokenEdits.length)
            : t.every(brokenEdits.length)}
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
        {order.map((p) => (
          <button
            key={p}
            type="button"
            tabIndex={-1}
            onClick={() => choose(p)}
            className={clsx(
              'h-full rounded-[3px] transition-colors motion-reduce:transition-none',
              !filter || filter === p ? places[p].dot : places[p].dim,
            )}
            style={{ flexGrow: count(p), flexBasis: 0 }}
          />
        ))}
      </div>

      <div
        className="mt-3 flex flex-wrap gap-1"
        role="group"
        aria-label={t.filter}
      >
        {order.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={filter === p}
            onClick={() => choose(p)}
            className={clsx(
              '-ml-1 flex items-center gap-1.5 rounded-full px-2 py-0.5 text-left text-xs transition-colors motion-reduce:transition-none',
              filter === p
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
            )}
          >
            <span
              className={clsx('size-2 flex-none rounded-full', places[p].dot)}
            />
            {places[p].label}
            <span className={clsx('tabular-nums', tone.faint)}>{count(p)}</span>
          </button>
        ))}
      </div>

      <ul className="mt-6 min-h-138 divide-y divide-zinc-100 border-y border-zinc-100 dark:divide-zinc-800 dark:border-zinc-800">
        {rows.map((edit) => {
          let key = edit.id + edit.targetId
          let expanded = open === key
          return (
            <li key={key}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : key)}
                className="group flex w-full items-start gap-3 py-3.5 text-left"
              >
                <span
                  className={clsx(
                    'mt-1.5 size-2 flex-none rounded-full',
                    places[edit.group].dot,
                  )}
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={clsx(
                      'block text-sm font-medium group-hover:underline group-hover:decoration-zinc-300 group-hover:underline-offset-4 dark:group-hover:decoration-zinc-600',
                      tone.ink,
                    )}
                  >
                    {t.rule(edit.rule)}
                  </span>
                  <span className={clsx('mt-0.5 block text-xs', tone.faint)}>
                    {edit.place}
                  </span>
                </span>
                <span
                  className={clsx(
                    'shrink-0 text-right text-sm tabular-nums',
                    tone.soft,
                  )}
                >
                  {edit.gone ?? t.never}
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
                  <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-lg bg-zinc-50 px-4 py-3 text-sm leading-6 dark:bg-zinc-800/50">
                    <dt className={tone.faint}>
                      {edit.put ? t.find : t.remove}
                    </dt>
                    <dd lang="fr" className={tone.ink}>
                      {edit.find}
                    </dd>
                    {edit.put && (
                      <>
                        <dt className={tone.faint}>{t.replace}</dt>
                        <dd lang="fr" className={tone.soft}>
                          {edit.put}
                        </dd>
                      </>
                    )}
                  </dl>
                  <p className={clsx('mt-2 px-4 text-xs', tone.faint)}>
                    <ArticleLink id={edit.id}>{edit.article}</ArticleLink>{' '}
                    {t.edits}{' '}
                    <ArticleLink id={edit.targetId}>{edit.target}</ArticleLink>,{' '}
                    {edit.code}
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
