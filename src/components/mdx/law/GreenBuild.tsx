'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { Frame, Handle, tone, useScrub } from './shared'

// Statutory severance for the first three years of a job, in months of salary.
// Code du travail L. 1234-9 (right opens at 8 months), R. 1234-1 (incomplete
// years count pro rata, by full months), R. 1234-2 (a quarter month per year).
const SALARY = 2400
const MAX_MONTHS = 36
const MAX_PAY = 1800

const law = (months: number) => (months < 8 ? 0 : (months / 12 / 4) * SALARY)
// The project's Lean model counts completed years only.
const model = (months: number) =>
  months < 8 ? 0 : (Math.floor(months / 12) / 4) * SALARY

const x = (months: number) => (months / MAX_MONTHS) * 100
const y = (pay: number) => 100 - (pay / MAX_PAY) * 100
const euros = (n: number, locale: Locale) =>
  locale === 'fr'
    ? `${n.toLocaleString('fr-FR')} €`
    : `€${n.toLocaleString('en-US')}`

const text = {
  en: {
    title: 'Green build, wrong law.',
    caption: (salary: string) =>
      `Drag to change how long the employee has been in the job. Severance is computed on a salary of ${salary} a month, from the Code du travail and from a Lean model that compiled without an error.`,
    time: 'Time in the job',
    months: (n: number) => `${n} ${n === 1 ? 'month' : 'months'}`,
    model: 'Lean model',
    label: 'Months in the job',
    value: (time: string, due: string, computed: string) =>
      `${time}: ${due} by law, ${computed} in the Lean model`,
  },
  fr: {
    title: 'Tout compile, mais pas la bonne loi.',
    caption: (salary: string) =>
      `Faites glisser pour changer l’ancienneté du salarié. L’indemnité de licenciement est calculée sur un salaire de ${salary} par mois, d’après le Code du travail et d’après un modèle Lean qui a compilé sans erreur.`,
    time: 'Ancienneté',
    months: (n: number) => `${n} mois`,
    model: 'Modèle Lean',
    label: 'Ancienneté en mois',
    value: (time: string, due: string, computed: string) =>
      `${time} : ${due} selon la loi, ${computed} dans le modèle Lean`,
  },
}

const lawPath = `M0 100H${x(8)}V${y(law(8))}L${x(36)} ${y(law(36))}`
const modelPath = `M0 100H${x(12)}V${y(600)}H${x(24)}V${y(1200)}H${x(36)}V${y(1800)}`

export default function GreenBuild({ locale = 'en' }: { locale?: Locale }) {
  let t = text[locale]
  let [months, setMonths] = useState(8)
  let scrub = useScrub({
    min: 0,
    max: MAX_MONTHS,
    step: 1,
    value: months,
    onChange: (next) => setMonths(Math.round(next)),
  })
  let due = law(months)
  let computed = model(months)

  return (
    <Frame title={t.title} caption={t.caption(euros(SALARY, locale))}>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
        <div className="col-span-2 sm:col-span-1">
          <p className={clsx('text-xs', tone.faint)}>{t.time}</p>
          <p
            className={clsx(
              'text-2xl font-semibold tracking-tight tabular-nums',
              tone.ink,
            )}
          >
            {t.months(months)}
          </p>
        </div>
        {(
          [
            ['Code du travail', due, tone.solid],
            [t.model, computed, tone.holeSolid],
          ] as const
        ).map(([label, value, swatch]) => (
          <div key={label}>
            <p className={clsx('flex items-center gap-2 text-xs', tone.faint)}>
              <span className={clsx('h-0.5 w-4 rounded-full', swatch)} />
              {label}
            </p>
            <p
              className={clsx(
                'text-2xl font-semibold tracking-tight tabular-nums',
                tone.ink,
              )}
            >
              {euros(value, locale)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-[auto_1fr] gap-x-3">
        <div
          className={clsx(
            'flex flex-col justify-between text-right text-[11px] leading-none tabular-nums',
            tone.faint,
          )}
          aria-hidden="true"
        >
          {[1800, 1200, 600, 0].map((pay) => (
            <span key={pay}>{euros(pay, locale)}</span>
          ))}
        </div>
        <div
          {...scrub.plot}
          className="relative h-52 cursor-ew-resize touch-pan-y select-none sm:h-60"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <path
              d={[0, 600, 1200, 1800].map((p) => `M0 ${y(p)}H100`).join('')}
              className="stroke-zinc-200 dark:stroke-zinc-700/70"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={modelPath}
              fill="none"
              strokeWidth={2}
              strokeLinejoin="round"
              className="stroke-amber-600 dark:stroke-amber-300"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={lawPath}
              fill="none"
              strokeWidth={2}
              strokeLinejoin="round"
              className="stroke-turquoise dark:stroke-aqua"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {(
            [
              [computed, tone.holeSolid],
              [due, tone.solid],
            ] as const
          ).map(([pay, swatch]) => (
            <span
              key={swatch}
              className={clsx(
                'absolute z-20 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white dark:ring-zinc-900',
                swatch,
              )}
              style={{ left: `${x(months)}%`, top: `${y(pay)}%` }}
            />
          ))}
          <Handle
            {...scrub.handle}
            left={x(months)}
            label={t.label}
            valueText={t.value(
              t.months(months),
              euros(due, locale),
              euros(computed, locale),
            )}
          />
        </div>
        <div />
        <div
          className={clsx(
            'relative mt-4 h-4 text-[11px] tabular-nums',
            tone.faint,
          )}
          aria-hidden="true"
        >
          {[8, 12, 24].map((m) => (
            <span
              key={m}
              className="absolute -translate-x-1/2 whitespace-nowrap"
              style={{ left: `${x(m)}%` }}
            >
              {m}
            </span>
          ))}
          <span className="absolute right-0">{t.months(36)}</span>
        </div>
      </div>

      <p
        className={clsx(
          'mt-6 inline-flex max-w-full items-center gap-2 rounded-lg bg-zinc-100 px-3 py-1.5 font-mono text-[11px] whitespace-nowrap sm:text-xs dark:bg-zinc-800',
          tone.soft,
        )}
      >
        <span className="size-2 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
        Build completed successfully (30 jobs).
      </p>
    </Frame>
  )
}
