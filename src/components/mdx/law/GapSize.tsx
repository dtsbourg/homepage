'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { Chip, Frame, tone } from './shared'

// Three gaps that look identical to a solver, on paper and in practice.

type Segment = { from: number; to: number; label: string; note: string }
type View = {
  headline: string
  detail: string
  min: number
  max: number
  ticks: [number, string][]
  segments: Segment[]
  hole: [number, number]
}
type Rule = {
  key: string
  name: string
  article: string
  paper: View
  practice: View | 'tax'
  practiceHeadline?: string
  practiceDetail?: string
}

const contract: View = {
  headline: 'Every six-month contract',
  detail:
    'One month’s notice below six months, two months’ notice above. At exactly six, the article says nothing.',
  min: 3,
  max: 9,
  ticks: [
    [4, '4 months'],
    [6, '6 months'],
    [8, '8 months'],
  ],
  segments: [
    {
      from: 3,
      to: 6,
      label: '1 month’s notice',
      note: 'inférieure à six mois',
    },
    {
      from: 6,
      to: 9,
      label: '2 months’ notice',
      note: 'supérieure à six mois',
    },
  ],
  hole: [6, 6],
}

const rules: Rule[] = [
  {
    key: 'night',
    name: 'Night work at 16',
    article: 'Code du travail, L. 3163-1',
    paper: {
      headline: 'Everyone aged 16',
      detail:
        'Count age in whole years, and 16 is neither “more than sixteen” nor “less than sixteen”.',
      min: 14.6,
      max: 18,
      ticks: [
        [15.3, '15'],
        [16.5, '16'],
        [17.5, '17'],
      ],
      segments: [
        { from: 14.6, to: 16, label: '8 pm–6 am', note: 'moins de seize ans' },
        { from: 17, to: 18, label: '10 pm–6 am', note: 'plus de seize ans' },
      ],
      hole: [16, 17],
    },
    practice: {
      headline: 'One day, the 16th birthday',
      detail:
        'Count age in days, and the gap closes the next morning. Official guidance reads the rule as “16 to under 18”.',
      min: 14.6,
      max: 18,
      ticks: [
        [16, '16th birthday'],
        [17, '17th'],
      ],
      segments: [
        { from: 14.6, to: 16, label: '8 pm–6 am', note: 'moins de seize ans' },
        { from: 16, to: 18, label: '10 pm–6 am', note: 'plus de seize ans' },
      ],
      hole: [16, 16],
    },
  },
  {
    key: 'contract',
    name: 'Six-month contract',
    article: 'Code de la santé publique, R. 6152-942',
    paper: contract,
    practice: {
      ...contract,
      headline: 'Still every six-month contract',
      detail:
        'Six months is a length people sign for. The article just before this one plans for it, with “six months or less”.',
    },
  },
  {
    key: 'tv',
    name: 'TV tax at €10M',
    article: 'Code des impositions sur les biens et services, L. 453-20',
    paper: {
      headline: 'Revenue of exactly €10M',
      detail:
        'The table gives a rate below ten million euros and a rate above, and none for ten million.',
      min: 8,
      max: 12,
      ticks: [
        [9, '€9M'],
        [10, '€10M'],
        [11, '€11M'],
      ],
      segments: [
        { from: 8, to: 10, label: '0%', note: 'inférieure à 10' },
        { from: 10, to: 12, label: '0.5%', note: 'supérieure à 10' },
      ],
      hole: [10, 10],
    },
    practice: 'tax',
    practiceHeadline: 'Nobody',
    practiceDetail:
      'Each rate applies only to its own slice of revenue, so the tax due runs straight through ten million.',
  },
]

const contractFr: View = {
  headline: 'Tous les contrats de six mois',
  detail:
    'Un mois de préavis en dessous de six mois, deux mois au-dessus. À six mois pile, l’article ne dit rien.',
  min: 3,
  max: 9,
  ticks: [
    [4, '4 mois'],
    [6, '6 mois'],
    [8, '8 mois'],
  ],
  segments: [
    {
      from: 3,
      to: 6,
      label: '1 mois de préavis',
      note: 'inférieure à six mois',
    },
    {
      from: 6,
      to: 9,
      label: '2 mois de préavis',
      note: 'supérieure à six mois',
    },
  ],
  hole: [6, 6],
}

const rulesFr: Rule[] = [
  {
    key: 'night',
    name: 'Travail de nuit à 16 ans',
    article: 'Code du travail, L. 3163-1',
    paper: {
      headline: 'Tous les jeunes de 16 ans',
      detail:
        'Si l’on compte l’âge en années entières, 16 ans n’est ni « plus de seize ans » ni « moins de seize ans ».',
      min: 14.6,
      max: 18,
      ticks: [
        [15.3, '15'],
        [16.5, '16'],
        [17.5, '17'],
      ],
      segments: [
        { from: 14.6, to: 16, label: '20 h – 6 h', note: 'moins de seize ans' },
        { from: 17, to: 18, label: '22 h – 6 h', note: 'plus de seize ans' },
      ],
      hole: [16, 17],
    },
    practice: {
      headline: 'Un jour, celui des 16 ans',
      detail:
        'Si l’on compte l’âge en jours, le trou se referme le lendemain matin. La fiche officielle lit la règle ainsi : « De 16 à moins de 18 ans ».',
      min: 14.6,
      max: 18,
      ticks: [
        [16, '16e anniversaire'],
        [17, '17e'],
      ],
      segments: [
        { from: 14.6, to: 16, label: '20 h – 6 h', note: 'moins de seize ans' },
        { from: 16, to: 18, label: '22 h – 6 h', note: 'plus de seize ans' },
      ],
      hole: [16, 16],
    },
  },
  {
    key: 'contract',
    name: 'Contrat de six mois',
    article: 'Code de la santé publique, R. 6152-942',
    paper: contractFr,
    practice: {
      ...contractFr,
      headline: 'Toujours tous les contrats de six mois',
      detail:
        'On signe vraiment des contrats de six mois. L’article juste avant celui-ci prévoit ce cas : six mois ou moins.',
    },
  },
  {
    key: 'tv',
    name: 'Taxe sur la télévision à 10 M€',
    article: 'Code des impositions sur les biens et services, L. 453-20',
    paper: {
      headline: 'Des recettes de 10 M€ exactement',
      detail:
        'Le barème donne un taux en dessous de dix millions d’euros, un taux au-dessus, et aucun pour dix millions.',
      min: 8,
      max: 12,
      ticks: [
        [9, '9 M€'],
        [10, '10 M€'],
        [11, '11 M€'],
      ],
      segments: [
        { from: 8, to: 10, label: '0 %', note: 'inférieure à 10' },
        { from: 10, to: 12, label: '0,5 %', note: 'supérieure à 10' },
      ],
      hole: [10, 10],
    },
    practice: 'tax',
    practiceHeadline: 'Personne',
    practiceDetail:
      'Chaque taux ne s’applique qu’à sa propre tranche : l’impôt dû passe par dix millions sans rupture.',
  },
]

const text = {
  en: {
    title: 'Who can stand in the gap?',
    caption:
      'Three gaps found the same way and proved with the same one-line proof.',
    rule: 'Rule',
    reading: 'Reading',
    practice: 'In practice',
    paper: 'On paper',
    taxDue: 'Tax due',
    top: '€10,000',
    ticks: ['€9M', '€10M', '€11M'],
    rules,
  },
  fr: {
    title: 'Qui peut tomber dans le trou ?',
    caption:
      'Trois trous repérés de la même façon, et établis par la même preuve d’une ligne.',
    rule: 'Règle',
    reading: 'Lecture',
    practice: 'En pratique',
    paper: 'Sur le papier',
    taxDue: 'Impôt dû',
    top: '10 000 €',
    ticks: ['9 M€', '10 M€', '11 M€'],
    rules: rulesFr,
  },
}

function Strip({ view }: { view: View }) {
  let at = (n: number) => ((n - view.min) / (view.max - view.min)) * 100
  let point = view.hole[0] === view.hole[1]
  return (
    <div className="flex h-full flex-col justify-center">
      <div className="relative h-16">
        {view.segments.map((s) => (
          <div
            key={s.note}
            className={clsx(
              'absolute inset-y-0 flex flex-col justify-center overflow-hidden rounded-md px-2 sm:px-4',
              tone.covered,
            )}
            style={{
              left: `calc(${at(s.from)}% + ${point && s.from === view.hole[0] ? 4 : 1}px)`,
              width: `calc(${at(s.to) - at(s.from)}% - ${point ? 5 : 2}px)`,
            }}
          >
            <span
              className={clsx(
                'text-[13px] leading-snug font-semibold whitespace-nowrap sm:text-sm',
                tone.ink,
              )}
            >
              {s.label}
            </span>
            <span className={clsx('text-[11px] leading-tight', tone.soft)}>
              {s.note}
            </span>
          </div>
        ))}
        <div
          className={clsx(
            'absolute rounded-xs',
            point
              ? ['-inset-y-2 w-1 -translate-x-1/2 rounded-full', tone.holeSolid]
              : ['inset-y-0', tone.hole],
          )}
          style={
            point
              ? { left: `${at(view.hole[0])}%` }
              : {
                  left: `calc(${at(view.hole[0])}% + 1px)`,
                  width: `calc(${at(view.hole[1]) - at(view.hole[0])}% - 2px)`,
                }
          }
        />
      </div>
      <div
        className={clsx(
          'relative mt-4 h-4 text-[11px] tabular-nums',
          tone.faint,
        )}
      >
        {view.ticks.map(([n, label]) => (
          <span
            key={label}
            className="absolute -translate-x-1/2 whitespace-nowrap"
            style={{ left: `${at(n)}%` }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

// Tax due between €8M and €12M: 0% on the slice up to €10M, 0.5% above it.
function TaxDue({ t }: { t: (typeof text)['en'] }) {
  return (
    <div className="flex h-full flex-col justify-center">
      <div
        className={clsx(
          'mb-1 flex justify-between text-[11px] tabular-nums',
          tone.faint,
        )}
      >
        <span>{t.taxDue}</span>
        <span>{t.top}</span>
      </div>
      <div className="relative h-16">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M0 100H100"
            className="stroke-zinc-200 dark:stroke-zinc-700/70"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 100H50L100 0"
            fill="none"
            strokeWidth={2.25}
            strokeLinejoin="round"
            strokeLinecap="round"
            className="stroke-turquoise dark:stroke-aqua"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span
          className={clsx(
            'absolute bottom-0 left-1/2 size-3 -translate-x-1/2 translate-y-1/2 rounded-full ring-2 ring-white dark:ring-zinc-900',
            tone.solid,
          )}
        />
      </div>
      <div
        className={clsx(
          'relative mt-4 h-4 text-[11px] tabular-nums',
          tone.faint,
        )}
      >
        {t.ticks.map((label, i) => (
          <span
            key={label}
            className="absolute -translate-x-1/2"
            style={{ left: `${(i + 1) * 25}%` }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function GapSize({ locale = 'en' }: { locale?: Locale }) {
  let t = text[locale]
  let [key, setKey] = useState('night')
  let [practice, setPractice] = useState(false)
  let rule = t.rules.find((r) => r.key === key)!
  let view = practice ? rule.practice : rule.paper
  let headline = view === 'tax' ? rule.practiceHeadline : view.headline
  let detail = view === 'tax' ? rule.practiceDetail : view.detail

  return (
    <Frame title={t.title} caption={t.caption}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.rule}>
          {t.rules.map((r) => (
            <Chip
              key={r.key}
              pressed={r.key === key}
              onClick={() => setKey(r.key)}
            >
              {r.name}
            </Chip>
          ))}
        </div>
        <div
          className="flex rounded-full bg-zinc-100 p-0.5 dark:bg-zinc-800"
          role="group"
          aria-label={t.reading}
        >
          {[false, true].map((value) => (
            <button
              key={String(value)}
              type="button"
              aria-pressed={practice === value}
              onClick={() => setPractice(value)}
              className={clsx(
                'rounded-full px-3 py-0.5 text-xs font-medium transition-colors motion-reduce:transition-none',
                practice === value
                  ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-600 dark:text-zinc-50'
                  : 'text-zinc-600 dark:text-zinc-400',
              )}
            >
              {value ? t.practice : t.paper}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 h-32">
        {view === 'tax' ? <TaxDue t={t} /> : <Strip view={view} />}
      </div>

      <div className="mt-6 min-h-34 sm:min-h-26" aria-live="polite">
        <p className={clsx('text-xs', tone.faint)}>{rule.article}</p>
        <p
          className={clsx(
            'mt-1 text-xl font-semibold tracking-tight sm:text-2xl',
            tone.ink,
          )}
        >
          {headline}
        </p>
        <p className={clsx('mt-1 text-sm', tone.soft)}>{detail}</p>
      </div>
    </Frame>
  )
}
