'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { Chip, Frame, Handle, tone, useScrub } from './shared'

// Communautés d'agglomération between 44,000 and 56,000 inhabitants.
// Source: DGCL, list at 1 January 2026, legal population (2023 vintage).
const places: [string, number][] = [
  ['Chaumont', 44654],
  ['Tulle Agglo', 44717],
  ['Privas Centre Ardèche', 45447],
  ['Pays de l’Or', 46659],
  ['Région Dieppoise', 47215],
  ['Épernay, Coteaux et Plaine de Champagne', 47927],
  ['Baie de Somme', 48436],
  ['Grand Villeneuvois', 49595],
  ['Provence-Alpes-Agglomération', 50634],
  ['Pays de Landerneau-Daoulas', 51416],
  ['Beaune, Côte et Sud', 51943],
  ['Annonay Rhône Agglo', 52152],
  ['Ouest Rhodanien', 52183],
  ['Le Grand Ouest Toulousain', 52255],
  ['Sorgues du Comtat', 52286],
  ['Saint-Avold Synergie', 52349],
  ['Terres de Montaigu', 52447],
  ['GrandSoissons', 52853],
  ['Lunel Agglo', 53129],
  ['Gap-Tallard-Durance', 53155],
  ['Flers Agglo', 53782],
  ['Concarneau Cornouaille', 53942],
  ['Territoires Vendômois', 54089],
  ['Val d’Europe', 55006],
  ['Région de Château-Thierry', 55121],
  ['Chauny Tergnier La Fère', 55212],
  ['Pays de Saint-Gilles-Croix-de-Vie', 55258],
  ['Luberon Monts de Vaucluse', 55925],
]

const MIN = 44000
const MAX = 56000
const GRAND_VILLENEUVOIS = 49595
const shortcuts: [string, number][] = [
  ['Baie de Somme', 48436],
  ['Grand Villeneuvois', GRAND_VILLENEUVOIS],
  ['Provence-Alpes', 50634],
]

const at = (n: number) => ((n - MIN) / (MAX - MIN)) * 100
const format = (n: number) => n.toLocaleString('en-US')

// Dots closer than SPACING stack upwards instead of overlapping.
const SPACING = 440
const dots = places.reduce<{ name: string; size: number; level: number }[]>(
  (placed, [name, size]) => {
    let level = 0
    while (placed.some((d) => d.level === level && size - d.size < SPACING)) {
      level++
    }
    return [...placed, { name, size, level }]
  },
  [],
)
const LEVELS = Math.max(...dots.map((d) => d.level)) + 1

type Row = { from: number; to: number; label: string; rate: number }

// The president's table, as printed, on this stretch of the axis.
const tables: { title: string; rows: Row[] }[] = [
  {
    title: 'Until 19 May 2026',
    rows: [
      { from: 20000, to: 49999, label: 'De 20 000 à 49 999', rate: 90 },
      { from: 50000, to: 99999, label: 'De 50 000 à 99 999', rate: 110 },
    ],
  },
  {
    title: 'Since 20 May 2026',
    rows: [
      { from: 20000, to: 49000, label: 'De 20 000 à 49 000', rate: 90 },
      { from: 50000, to: 99999, label: 'De 50 000 à 99 999', rate: 110 },
    ],
  },
]

function rateAt(rows: Row[], n: number) {
  return rows.find((row) => n >= row.from && n <= row.to)?.rate
}

export default function LawHole() {
  let [population, setPopulation] = useState(GRAND_VILLENEUVOIS)
  let nearest = dots.reduce((a, b) =>
    Math.abs(b.size - population) < Math.abs(a.size - population) ? b : a,
  )
  let place = nearest.size === population ? nearest : undefined

  let scrub = useScrub({
    min: MIN,
    max: MAX,
    step: 100,
    value: population,
    onChange: (next) => setPopulation(Math.round(next)),
  })

  // A drag settles on a community when it passes close to one.
  function settle() {
    if (Math.abs(nearest.size - population) <= 140) setPopulation(nearest.size)
    scrub.plot.onPointerUp()
  }

  let rates = tables.map((table) => rateAt(table.rows, population))

  return (
    <Frame
      title="The hole."
      caption={
        <>
          Drag to change the population. Each dot is a real communauté
          d’agglomération, with its legal population on 1 January 2026. The
          rates set the president’s pay, as a percentage of a civil-service
          reference salary.
        </>
      }
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Community">
        {shortcuts.map(([name, size]) => (
          <Chip
            key={name}
            pressed={population === size}
            onClick={() => setPopulation(size)}
          >
            {name}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div className="col-span-2 sm:col-span-1">
          <p className={clsx('truncate text-xs', tone.faint)}>
            {place ? place.name : 'Population'}
          </p>
          <p
            className={clsx(
              'text-2xl font-semibold tabular-nums tracking-tight',
              tone.ink,
            )}
          >
            {format(population)}
          </p>
        </div>
        {tables.map((table, i) => (
          <div key={table.title}>
            <p className={clsx('text-xs', tone.faint)}>{table.title}</p>
            <p
              className={clsx(
                'flex items-center gap-2 text-2xl font-semibold tabular-nums tracking-tight',
                tone.ink,
              )}
            >
              <span
                className={clsx(
                  'size-2 rounded-full',
                  rates[i] ? tone.solid : tone.holeSolid,
                )}
              />
              {rates[i] ? `${rates[i]}%` : 'No rate'}
            </p>
          </div>
        ))}
      </div>

      <div
        {...scrub.plot}
        onPointerUp={settle}
        className="relative mt-8 cursor-ew-resize touch-pan-y select-none pb-6"
      >
        {tables.map((table, i) => (
          <div key={table.title} className={i ? 'mt-4' : ''}>
            <p className={clsx('text-xs', tone.faint)}>{table.title}</p>
            <div className="relative mt-1 h-11 overflow-hidden rounded-md">
              {table.rows.map((row) => {
                let left = Math.max(0, at(row.from))
                let right = Math.min(100, at(row.to + 1))
                return (
                  <div
                    key={row.label}
                    className={clsx(
                      'absolute inset-y-0 flex flex-col justify-center overflow-hidden px-2 leading-tight sm:px-3',
                      tone.covered,
                    )}
                    style={{ left: `${left}%`, width: `${right - left}%` }}
                  >
                    <span
                      className={clsx(
                        'text-sm font-semibold tabular-nums leading-tight',
                        tone.ink,
                      )}
                    >
                      {row.rate}%
                    </span>
                    <span
                      className={clsx(
                        'whitespace-nowrap text-[11px] tabular-nums leading-tight',
                        tone.soft,
                      )}
                    >
                      {row.label}
                    </span>
                  </div>
                )
              })}
              {i === 0 ? (
                <div
                  className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white dark:bg-zinc-900"
                  style={{ left: `${at(50000)}%` }}
                />
              ) : (
                <div
                  className={clsx('absolute inset-y-0', tone.hole)}
                  style={{
                    left: `${at(49001)}%`,
                    width: `${at(50000) - at(49001)}%`,
                  }}
                />
              )}
            </div>
          </div>
        ))}

        <div
          className="relative mt-6"
          style={{ height: LEVELS * 13 + 2 }}
          aria-hidden="true"
        >
          {dots.map((dot) => {
            let inHole = dot.size > 49000 && dot.size < 50000
            return (
              <span
                key={dot.name}
                className={clsx(
                  'absolute size-2.5 -translate-x-1/2 rounded-full transition-transform motion-reduce:transition-none',
                  inHole ? tone.holeSolid : tone.solid,
                  place === dot && 'z-20 scale-125',
                )}
                style={{ left: `${at(dot.size)}%`, bottom: dot.level * 13 }}
              />
            )
          })}
        </div>

        <Handle
          {...scrub.handle}
          left={at(population)}
          label="Population"
          valueText={`${format(population)} inhabitants${place ? `, ${place.name}` : ''}. Rate since May 2026: ${rates[1] ? `${rates[1]}%` : 'none'}`}
        />
      </div>

      <div
        className={clsx(
          'relative mt-3 h-5 border-t border-zinc-200 text-[11px] tabular-nums dark:border-zinc-700/70',
          tone.faint,
        )}
        aria-hidden="true"
      >
        {[45000, 50000, 55000].map((tick) => (
          <span
            key={tick}
            className="absolute top-2 -translate-x-1/2"
            style={{ left: `${at(tick)}%` }}
          >
            {format(tick)}
          </span>
        ))}
      </div>
    </Frame>
  )
}
