'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { findingsFr } from './findings.fr'
import { PageButton, tone } from './shared'

// The 22 single-article findings of fr-law-formal that survived reading,
// with the wording of each article as of the archive of 8 November 2026.

type Width = 'wide' | 'overlap' | 'value' | 'day' | 'none'

const widths: Record<Width, { dot: string; bar: string; dim: string }> = {
  wide: {
    dot: 'bg-amber-600 dark:bg-amber-300',
    bar: 'bg-amber-600 dark:bg-amber-300',
    dim: 'bg-amber-600/25 dark:bg-amber-300/25',
  },
  overlap: {
    dot: 'bg-darkLavender dark:bg-lavender',
    bar: 'bg-darkLavender dark:bg-lavender',
    dim: 'bg-darkLavender/25 dark:bg-lavender/25',
  },
  value: {
    dot: 'bg-turquoise dark:bg-aqua',
    bar: 'bg-turquoise dark:bg-aqua',
    dim: 'bg-turquoise/25 dark:bg-aqua/25',
  },
  day: {
    dot: 'bg-zinc-400 dark:bg-zinc-500',
    bar: 'bg-zinc-400 dark:bg-zinc-500',
    dim: 'bg-zinc-400/30 dark:bg-zinc-500/30',
  },
  none: {
    dot: 'ring-1 ring-inset ring-zinc-400 dark:ring-zinc-500',
    bar: 'bg-zinc-200 dark:bg-zinc-700',
    dim: 'bg-zinc-200/50 dark:bg-zinc-700/40',
  },
}

const order: Width[] = ['wide', 'overlap', 'value', 'day', 'none']
const PAGE = 5

type Finding = {
  code: string
  article: string
  id: string
  since: string
  rule: string
  boundary: string
  width: Width
  text: string
}

const findings: Finding[] = [
  {
    code: 'Code général des collectivités territoriales',
    article: 'R. 5216-1',
    id: 'LEGIARTI000054112145',
    since: '2026',
    rule: 'President’s pay, communautés d’agglomération',
    boundary: '49,001 to 49,999 inhabitants',
    width: 'wide',
    text: 'De 20 000 à 49 000 : 90 · De 50 000 à 99 999 : 110 · Plus de 100 000 : 145',
  },
  {
    code: 'Code général des collectivités territoriales',
    article: 'R. 5215-2-1',
    id: 'LEGIARTI000054112152',
    since: '2026',
    rule: 'President’s pay, communautés urbaines',
    boundary: '49,001 to 49,999 inhabitants',
    width: 'wide',
    text: 'De 20 000 à 49 000 : 90 · De 50 000 à 99 999 : 110 · Plus de 100 000 : 145',
  },
  {
    code: 'Code de commerce',
    article: 'A. 663-21',
    id: 'LEGIARTI000041684942',
    since: '2020',
    rule: 'Fee for checking a claim in insolvency',
    boundary: 'A claim of exactly €150',
    width: 'overlap',
    text: 'De 40 à 150 : 28,22 € · Supérieur ou égal à 150 : 47,03 €',
  },
  {
    code: 'Code de la santé publique',
    article: 'R. 6152-942',
    id: 'LEGIARTI000050807531',
    since: '2024',
    rule: 'Notice for temporary associate practitioners',
    boundary: 'A six-month contract',
    width: 'value',
    text: '… un mois pour les contrats d’une durée inférieure à six mois et à deux mois pour les contrats d’une durée supérieure à six mois.',
  },
  {
    code: 'Code de la santé publique',
    article: 'R. 6152-82',
    id: 'LEGIARTI000006918345',
    since: '2006',
    rule: 'Counting service for a practitioner’s severance',
    boundary: 'Exactly six months of service',
    width: 'value',
    text: 'Toute durée de service supérieure à six mois est comptée pour un an et toute durée de service inférieure à six mois n’est pas prise en compte.',
  },
  {
    code: 'Code général des collectivités territoriales',
    article: 'R. 2336-3',
    id: 'LEGIARTI000027375982',
    since: '2013',
    rule: 'Collecting contributions to the FPIC equalisation fund',
    boundary: 'A contribution of €10,000',
    width: 'value',
    text: '1° Si le montant de la contribution individuelle est inférieur à 10 000 euros, le prélèvement est réalisé en une fois … 2° Si le montant de la contribution est supérieur à 10 000 euros, les prélèvements sont réalisés mensuellement.',
  },
  {
    code: 'Code général des collectivités territoriales',
    article: 'R. 2336-6',
    id: 'LEGIARTI000027375968',
    since: '2013',
    rule: 'Paying out the FPIC equalisation fund',
    boundary: 'A payment of €10,000',
    width: 'value',
    text: '1° Si le montant de l’attribution est inférieur à 10 000 euros, le versement est réalisé en une fois … 2° Si le montant de l’attribution est supérieur à 10 000 euros, les versements sont réalisés mensuellement.',
  },
  {
    code: 'Code général de la fonction publique',
    article: 'D. 132-40',
    id: 'LEGIARTI000050546621',
    since: '2025',
    rule: 'Equal-pay index for public employers, indicator 6',
    boundary: 'A result of 10 points',
    width: 'value',
    text: 'Inférieur à 10 : 0 points · Supérieur à 10 : 1 point · Supérieur à 20 : 2 points …',
  },
  {
    code: 'Code des transports',
    article: 'R. 5521-8',
    id: 'LEGIARTI000051480859',
    since: '2025',
    rule: 'Extending a fisher’s medical certificate at sea',
    boundary: 'Exactly three days at sea',
    width: 'value',
    text: '… d’une longueur égale ou supérieure à 24 mètres ou passant normalement plus de trois jours en mer … d’une longueur inférieure à 24 mètres et passant normalement moins de trois jours en mer …',
  },
  {
    code: 'Code général des collectivités territoriales',
    article: 'L. 1111-9-1',
    id: 'LEGIARTI000045210209',
    since: '2025',
    rule: 'Seats on the regional public-action conference',
    boundary: 'A grouping of 30,000 inhabitants',
    width: 'value',
    text: '3° Les présidents des établissements publics de coopération intercommunale à fiscalité propre de plus de 30 000 habitants … 4° Un représentant élu des établissements … de moins de 30 000 habitants …',
  },
  {
    code: 'Code général des collectivités territoriales',
    article: 'D. 3142-1',
    id: 'LEGIARTI000006397296',
    since: '2000',
    rule: 'Mayors on the departmental investment conference',
    boundary: 'A commune of 2,000 inhabitants',
    width: 'value',
    text: '1° Trois maires de communes de moins de 2 000 habitants … 2° Trois maires de communes de plus de 2 000 habitants …',
  },
  {
    code: 'Code de commerce',
    article: 'R. 752-6',
    id: 'LEGIARTI000046423477',
    since: '2022',
    rule: 'Applications for large retail permits',
    boundary: 'A store of 300 m²',
    width: 'value',
    text: '… chacun des magasins de plus de 300 mètres carrés de surface de vente ; – l’estimation du nombre de magasins de moins de 300 mètres carrés …',
  },
  {
    code: 'Code du travail',
    article: 'L. 3163-1',
    id: 'LEGIARTI000006902789',
    since: '2008',
    rule: 'Night work for young workers',
    boundary: 'The 16th birthday',
    width: 'day',
    text: '1° Pour les jeunes travailleurs de plus de seize ans et de moins de dix-huit ans … 2° Pour les jeunes travailleurs de moins de seize ans …',
  },
  {
    code: 'Code de la santé publique',
    article: 'R. 3112-1',
    id: 'LEGIARTI000006911737',
    since: '2006',
    rule: 'BCG vaccination of children',
    boundary: 'The 6th birthday',
    width: 'day',
    text: 'A.-Les enfants de moins de six ans accueillis … B.-Les enfants de plus de six ans, les adolescents et les jeunes adultes …',
  },
  {
    code: 'Code général de la fonction publique',
    article: 'L. 515-3',
    id: 'LEGIARTI000044425612',
    since: '2022',
    rule: 'Parental leave after an adoption',
    boundary: 'A child arriving on its 3rd birthday',
    width: 'day',
    text: 'a) Trois ans … de l’enfant âgé de moins de trois ans ; b) Un an … de l’enfant âgé de plus de trois ans …',
  },
  {
    code: 'Code monétaire et financier',
    article: 'D. 762-8',
    id: 'LEGIARTI000046633190',
    since: '2022',
    rule: 'Valuing shares by how long they have been listed',
    boundary: 'One and two years after listing',
    width: 'day',
    text: '… depuis moins d’un an ; … depuis plus d’un an, mais moins de deux ans ; … depuis plus de deux ans, mais moins de trois ans.',
  },
  {
    code: 'Code de la construction et de l’habitation',
    article: 'R. 315-32',
    id: 'LEGIARTI000039042305',
    since: '2019',
    rule: 'Closing a home-savings plan early',
    boundary: 'Exactly two years after the first deposit',
    width: 'day',
    text: '… lorsque celle-ci intervient moins de deux ans après la date de versement du dépôt initial … lorsque la résiliation intervient plus de deux ans après …',
  },
  {
    code: 'Code de l’environnement',
    article: 'R. 543-21',
    id: 'LEGIARTI000027298318',
    since: '2013',
    rule: 'Ban on appliances containing PCBs',
    boundary: 'Made on 1 January 1976 or 1981',
    width: 'day',
    text: '… fabriqué avant le 1er janvier 1976 ; … fabriqué après le 1er janvier 1976 et avant le 1er janvier 1981 ; … fabriqué après le 1er janvier 1981.',
  },
  {
    code: 'Code général des collectivités territoriales',
    article: 'L. 2113-22-1',
    id: 'LEGIARTI000048850000',
    since: '2023',
    rule: 'Guaranteed grant for newly merged communes',
    boundary: 'Creation order issued on 2 January 2023',
    width: 'day',
    text: '… dont l’arrêté de création a été pris avant le 2 janvier 2023 … dont l’arrêté de création a été pris après le 2 janvier 2023 …',
  },
  {
    code: 'Code de la construction et de l’habitation',
    article: 'R. 861-20',
    id: 'LEGIARTI000047398875',
    since: '2023',
    rule: 'Housing aid in residential homes',
    boundary: 'Opened on 1 January 2023',
    width: 'day',
    text: '1° Pour les logements-foyers mis en service avant le 1er janvier 2023 … 2° Pour les logements-foyers mis en service après le 1er janvier 2023 …',
  },
  {
    code: 'Code de l’environnement',
    article: 'R. 431-8',
    id: 'LEGIARTI000006838391',
    since: '2007',
    rule: 'Which fish farms count as authorised',
    boundary: 'Authorised on 1 October 2006',
    width: 'day',
    text: '… avant le 1er octobre 2006, ont été autorisées … après le 1er octobre 2006, ont été autorisées …',
  },
  {
    code: 'Code des impositions sur les biens et services',
    article: 'L. 453-20',
    id: 'LEGIARTI000048626123',
    since: '2024',
    rule: 'Tax on television services',
    boundary: 'Revenue of exactly €10M',
    width: 'none',
    text: 'Inférieure à 10 : 0 % · Supérieure à 10 et inférieure ou égale à 250 : 0,5 % …',
  },
]

// A small picture of each gap: two rules on a line, and what lies between.
function Glyph({ width }: { width: Width }) {
  let rule = 'absolute inset-y-0 rounded-xs bg-zinc-300 dark:bg-zinc-600'
  return (
    <span
      className="relative block h-3 w-10 shrink-0 sm:w-14"
      aria-hidden="true"
    >
      {width === 'none' ? (
        <span className={clsx(rule, 'inset-x-0')} />
      ) : (
        <>
          <span className={clsx(rule, 'right-[58%] left-0')} />
          <span className={clsx(rule, 'right-0 left-[58%]')} />
        </>
      )}
      {width === 'wide' && (
        <span className="absolute inset-y-0 right-[42%] left-[34%] rounded-xs bg-amber-500/60 dark:bg-amber-300/70" />
      )}
      {width === 'overlap' && (
        <span className="absolute -inset-y-0.5 left-[52%] w-[12%] rounded-xs bg-darkLavender dark:bg-lavender" />
      )}
      {width === 'value' && (
        <span className="absolute -inset-y-1 left-[58%] w-[3px] -translate-x-1/2 rounded-full bg-turquoise dark:bg-aqua" />
      )}
      {width === 'day' && (
        <span className="absolute -inset-y-1 left-[58%] w-px -translate-x-1/2 bg-zinc-500 dark:bg-zinc-400" />
      )}
    </span>
  )
}

const text = {
  en: {
    widths: {
      wide: '999 values',
      overlap: 'Two answers',
      value: 'One value',
      day: 'One day',
      none: 'No effect',
    },
    some: (shown: number, total: number) => `${shown} of ${total} findings`,
    every: (total: number) =>
      `${total} findings, by how much room the gap leaves`,
    filter: 'Filter by gap',
    since: 'current wording since',
    title: 'Every finding left after reading.',
    caption:
      'Open one to read the article’s own words. “One day” means the gap closes once time is counted in days, as with a birthday or a date.',
    all: 'Show all',
    of: 'of',
    previous: 'Previous page',
    next: 'Next page',
  },
  fr: {
    widths: {
      wide: '999 valeurs',
      overlap: 'Deux réponses',
      value: 'Une valeur',
      day: 'Un jour',
      none: 'Sans effet',
    },
    some: (shown: number, total: number) => `${shown} anomalies sur ${total}`,
    every: (total: number) =>
      `${total} anomalies, selon la place que laisse le trou`,
    filter: 'Filtrer par trou',
    since: 'rédaction en vigueur depuis',
    title: 'Toutes les anomalies retenues après lecture.',
    caption:
      'Ouvrez-en une pour lire les mots mêmes de l’article. « Un jour » veut dire que le trou se referme dès qu’on compte le temps en jours, comme pour un anniversaire ou une date.',
    all: 'Tout afficher',
    of: 'sur',
    previous: 'Page précédente',
    next: 'Page suivante',
  },
}

export default function FindingsTable({ locale = 'en' }: { locale?: Locale }) {
  let t = text[locale]
  let words = (f: Finding) => (locale === 'fr' ? findingsFr[f.id] : f)
  let [filter, setFilter] = useState<Width | null>(null)
  let [page, setPage] = useState(0)
  let [open, setOpen] = useState<string | null>(null)

  let shown = findings.filter((f) => !filter || f.width === filter)
  let pages = Math.ceil(shown.length / PAGE)
  let rows = shown.slice(page * PAGE, page * PAGE + PAGE)
  let count = (w: Width) => findings.filter((f) => f.width === w).length

  function choose(next: Width | null) {
    setFilter(next === filter ? null : next)
    setPage(0)
    setOpen(null)
  }

  function turn(next: number) {
    setPage(next)
    setOpen(null)
  }

  return (
    <figure className="not-prose my-10 rounded-2xl border border-zinc-200 p-5 sm:p-8 lg:-mx-12 dark:border-zinc-700/60">
      <div className="flex items-baseline justify-between gap-4">
        <p className={clsx('text-sm font-semibold', tone.ink)}>
          {filter
            ? t.some(shown.length, findings.length)
            : t.every(findings.length)}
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
        {order.map((w) => (
          <button
            key={w}
            type="button"
            tabIndex={-1}
            onClick={() => choose(w)}
            className={clsx(
              'h-full rounded-[3px] transition-colors motion-reduce:transition-none',
              !filter || filter === w ? widths[w].bar : widths[w].dim,
            )}
            style={{ flexGrow: count(w), flexBasis: 0 }}
          />
        ))}
      </div>

      <div
        className="mt-3 flex flex-wrap gap-x-1 gap-y-1"
        role="group"
        aria-label={t.filter}
      >
        {order.map((w) => (
          <button
            key={w}
            type="button"
            aria-pressed={filter === w}
            onClick={() => choose(w)}
            className={clsx(
              '-ml-1 flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs transition-colors motion-reduce:transition-none',
              filter === w
                ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                : filter
                  ? 'text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
            )}
          >
            <span className={clsx('size-2 rounded-full', widths[w].dot)} />
            {t.widths[w]}
            <span className="text-zinc-400 tabular-nums dark:text-zinc-500">
              {count(w)}
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-6 min-h-100 divide-y divide-zinc-100 border-y border-zinc-100 sm:min-h-84 dark:divide-zinc-800 dark:border-zinc-800">
        {rows.map((f) => {
          let expanded = open === f.id
          return (
            <li key={f.id}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : f.id)}
                className="group flex w-full items-start gap-3 py-3.5 text-left sm:gap-4"
              >
                <span className="mt-1.5">
                  <Glyph width={f.width} />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={clsx(
                      'block text-sm font-medium group-hover:underline group-hover:decoration-zinc-300 group-hover:underline-offset-4 dark:group-hover:decoration-zinc-600',
                      tone.ink,
                    )}
                  >
                    {words(f).rule}
                  </span>
                  <span
                    className={clsx(
                      'mt-0.5 block text-sm sm:hidden',
                      tone.soft,
                    )}
                  >
                    {words(f).boundary}
                  </span>
                  <span className={clsx('mt-0.5 block text-xs', tone.faint)}>
                    {f.article}, {f.code}
                  </span>
                </span>
                <span
                  className={clsx(
                    'hidden w-48 shrink-0 text-right text-sm sm:block',
                    tone.soft,
                  )}
                >
                  {words(f).boundary}
                </span>
                <span
                  className={clsx(
                    'mt-0.5 w-3 shrink-0 text-center text-sm transition-transform motion-reduce:transition-none',
                    tone.faint,
                    expanded && 'rotate-90',
                  )}
                  aria-hidden="true"
                >
                  ›
                </span>
              </button>
              {expanded && (
                <div className="pb-4 sm:pr-7 sm:pl-18">
                  <blockquote
                    lang="fr"
                    className={clsx(
                      'rounded-lg bg-zinc-50 px-4 py-3 text-sm leading-6 dark:bg-zinc-800/50',
                      tone.soft,
                    )}
                  >
                    {f.text}
                  </blockquote>
                  <p className={clsx('mt-2 px-4 text-xs', tone.faint)}>
                    {t.widths[f.width]} · {t.since} {f.since} ·{' '}
                    <a
                      href={`https://www.legifrance.gouv.fr/codes/article_lc/${f.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-turquoise underline underline-offset-2 dark:text-aqua"
                    >
                      Légifrance
                    </a>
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
            <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
              {Array.from({ length: pages }, (_, i) => (
                <span
                  key={i}
                  className={clsx(
                    'size-1.5 rounded-full',
                    i === page
                      ? 'bg-zinc-700 dark:bg-zinc-300'
                      : 'bg-zinc-300 dark:bg-zinc-700',
                  )}
                />
              ))}
            </div>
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

      <figcaption className="mt-6 border-t border-zinc-200 pt-5 text-sm text-zinc-600 dark:border-zinc-700/60 dark:text-zinc-400">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
          {t.title}
        </span>{' '}
        {t.caption}
      </figcaption>
    </figure>
  )
}
