'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { Frame, Handle, tone, useScrub } from './shared'

// Ages in months, by birth month counted from September 1961.
// Legal age: Code de la sécurité sociale L. 161-17-2, in force 31 December 2025.
// Early starts: D. 351-1-1, in force 1 September 2026.
const FIRST = 1961 * 12 + 8
const LAST = 1970 * 12 + 11
const m = (year: number, month: number) => year * 12 + month - 1

function legal(b: number) {
  if (b <= m(1961, 12)) return 747
  if (b <= m(1962, 12)) return 750
  if (b <= m(1965, 3)) return 753
  if (b <= m(1965, 12)) return 756
  if (b <= m(1966, 12)) return 759
  if (b <= m(1967, 12)) return 762
  if (b <= m(1968, 12)) return 765
  return 768
}

function before20(b: number) {
  if (b <= m(1963, 8)) return 720
  if (b <= m(1963, 12)) return legal(b) - 30
  if (b <= m(1964, 12)) return 726
  if (b <= m(1965, 11)) return 729
  if (b <= m(1965, 12)) return 728
  if (b <= m(1969, 12)) return legal(b) - 30
  return 741
}

const before21 = () => 756

const TOP = 774
const BOTTOM = 714
const x = (b: number) => ((b - FIRST) / (LAST + 1 - FIRST)) * 100
const y = (age: number) => ((TOP - age) / (TOP - BOTTOM)) * 100

function path(age: (b: number) => number) {
  let d = `M0 ${y(age(FIRST))}`
  for (let b = FIRST + 1; b <= LAST; b++) {
    if (age(b) !== age(b - 1)) d += `H${x(b)}V${y(age(b))}`
  }
  return d + 'H100'
}

// Months, from September 1961, where the age for a start before 21 is no
// lower than the legal age (proved in lean/FrLaw/Retraite.lean).
const NO_GAIN_END = m(1966, 1)

// The area between the two lines where the "lowered" age is higher.
function lateArea() {
  let d = ''
  for (let b = FIRST; b < NO_GAIN_END; b++) {
    let gap = before21() - legal(b)
    if (gap > 0)
      d += `M${x(b)} ${y(before21())}H${x(b + 1)}V${y(legal(b))}H${x(b)}Z`
  }
  return d
}

const span = (months: number, locale: Locale) => {
  let years = Math.floor(months / 12)
  let rest = months % 12
  let parts = []
  if (locale === 'fr') {
    if (years) parts.push(`${years} an${years > 1 ? 's' : ''}`)
    if (rest) parts.push(`${rest} mois`)
    return parts.join(' et ')
  }
  if (years) parts.push(`${years} year${years > 1 ? 's' : ''}`)
  if (rest) parts.push(`${rest} month${rest > 1 ? 's' : ''}`)
  return parts.join(' ')
}

const text = {
  en: {
    title: 'Two early starts, one that does nothing.',
    caption:
      'Drag to change the month of birth. In the shaded years, the age for a start before 21 is never below the legal age. Ages are for people with the full number of quarters, read from the Code de la sécurité sociale as it stands since 1 September 2026.',
    born: 'Born in',
    legalAge: 'Legal age',
    series: ['Legal age', 'Started before 21', 'Started before 20'],
    same: 'Same as the legal age',
    reached: 'reached in',
    noGain: 'No earlier than the legal age',
    month: 'Month of birth',
  },
  fr: {
    title: 'Deux départs anticipés, dont un sans effet.',
    caption:
      'Faites glisser pour changer le mois de naissance. Dans les années colorées, l’âge prévu pour un début avant 21 ans n’est jamais inférieur à l’âge légal. Les âges valent pour une carrière complète en trimestres, selon le Code de la sécurité sociale en vigueur depuis le 1er septembre 2026.',
    born: 'Naissance en',
    legalAge: 'Âge légal',
    series: ['Âge légal', 'Début avant 21 ans', 'Début avant 20 ans'],
    same: 'Identique à l’âge légal',
    reached: 'atteint en',
    noGain: 'Pas plus tôt que l’âge légal',
    month: 'Mois de naissance',
  },
}

const versusLegal = (age: number, legalAge: number, locale: Locale) =>
  age === legalAge
    ? text[locale].same
    : age > legalAge
      ? `${text[locale].legalAge} + ${span(age - legalAge, locale)}`
      : `${text[locale].legalAge} − ${span(legalAge - age, locale)}`

const series = [
  {
    age: legal,
    stroke: 'stroke-zinc-900 dark:stroke-zinc-100',
    swatch: 'bg-zinc-900 dark:bg-zinc-100',
  },
  {
    age: before21,
    stroke: 'stroke-amber-600 dark:stroke-amber-300',
    swatch: tone.holeSolid,
  },
  {
    age: before20,
    stroke: 'stroke-turquoise dark:stroke-aqua',
    swatch: tone.solid,
  },
]

const monthName = (b: number, locale: Locale) =>
  new Date(Date.UTC(Math.floor(b / 12), b % 12, 1)).toLocaleDateString(
    locale === 'fr' ? 'fr-FR' : 'en-GB',
    {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    },
  )

const ageText = (age: number, locale: Locale) => {
  let rest = age % 12
  return locale === 'fr'
    ? `${Math.floor(age / 12)} ans${rest ? ` ${rest} mois` : ''}`
    : `${Math.floor(age / 12)} y${rest ? ` ${rest} m` : ''}`
}

export default function EarlyStart({ locale = 'en' }: { locale?: Locale }) {
  let t = text[locale]
  let [birth, setBirth] = useState(m(1964, 3))
  let scrub = useScrub({
    min: FIRST,
    max: LAST,
    step: 1,
    value: birth,
    onChange: (next) => setBirth(Math.round(next)),
  })

  return (
    <Frame title={t.title} caption={t.caption}>
      <p className={clsx('text-xs', tone.faint)}>{t.born}</p>
      <p className={clsx('text-2xl font-semibold tracking-tight', tone.ink)}>
        {monthName(birth, locale)}
      </p>
      <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-3">
        {series.map((line, i) => (
          <div key={i}>
            <p className={clsx('flex items-center gap-2 text-xs', tone.faint)}>
              <span className={clsx('h-0.5 w-4 rounded-full', line.swatch)} />
              {t.series[i]}
            </p>
            <p
              className={clsx(
                'text-xl font-semibold tracking-tight tabular-nums',
                tone.ink,
              )}
            >
              {ageText(line.age(birth), locale)}
            </p>
            <p className={clsx('text-xs', tone.faint)}>
              {t.reached} {monthName(birth + line.age(birth), locale)}
            </p>
            {line.age !== legal && (
              <p
                className={clsx(
                  'mt-1 text-xs font-semibold sm:whitespace-nowrap',
                  line.age(birth) >= legal(birth)
                    ? 'text-amber-700 dark:text-amber-300'
                    : tone.soft,
                )}
              >
                {versusLegal(line.age(birth), legal(birth), locale)}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 flex">
        <div
          className={clsx(
            'relative w-8 flex-none text-xs tabular-nums',
            tone.faint,
          )}
          aria-hidden="true"
        >
          {[64, 63, 62, 61, 60].map((age) => (
            <span
              key={age}
              className="absolute -translate-y-1/2"
              style={{ top: `${y(age * 12)}%` }}
            >
              {age}
            </span>
          ))}
        </div>
        <div
          {...scrub.plot}
          className="relative h-56 flex-1 cursor-ew-resize touch-pan-y select-none"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
            aria-hidden="true"
          >
            <rect
              x="0"
              y="0"
              width={x(NO_GAIN_END)}
              height="100"
              className="fill-amber-500/[0.07] dark:fill-amber-300/[0.07]"
            />
            <path
              d={lateArea()}
              className="fill-amber-500/30 dark:fill-amber-300/30"
            />
            {[64, 63, 62, 61, 60].map((age) => (
              <path
                key={age}
                d={`M0 ${y(age * 12)}H100`}
                className="stroke-zinc-200 dark:stroke-zinc-700/60"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {series.map((line, i) => (
              <path
                key={i}
                d={path(line.age)}
                fill="none"
                className={line.stroke}
                strokeWidth="2"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <p
            className="pointer-events-none absolute top-1 left-1 text-[11px] leading-tight font-semibold text-amber-700 dark:text-amber-300"
            style={{ maxWidth: `${x(NO_GAIN_END) - 2}%` }}
          >
            {t.noGain}
          </p>
          <Handle
            {...scrub.handle}
            left={x(birth + 0.5)}
            label={t.month}
            valueText={monthName(birth, locale)}
          />
        </div>
      </div>
      <div
        className={clsx(
          'relative mt-4 ml-8 h-4 text-xs tabular-nums',
          tone.faint,
        )}
        aria-hidden="true"
      >
        {[1962, 1964, 1966, 1968, 1970].map((year) => (
          <span
            key={year}
            className="absolute"
            style={{ left: `${x(m(year, 1))}%` }}
          >
            {year}
          </span>
        ))}
      </div>
    </Frame>
  )
}
