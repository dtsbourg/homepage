'use client'

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import clsx from 'clsx'

// A conjectured phase map for agent swarms, wired to a toy simulation of the
// essay's checkout bug. Social reinforcement (κ) runs left to right,
// independent exploration (μ) bottom to top. The solid line is the one
// boundary the essay derives (κ = 4μ); the other boundaries are conjecture.

// Simulation. Each round, every agent either explores (switches lead, μ),
// copies the majority of three random peers (κ), or keeps working. An agent on
// the mail log reproduces the retry with P_FIND per round; once that test is
// shared, an agent who copies peers switches if any of the three is on the log.
const N = 16
const ROUNDS = 40
const P_FIND = 0.03
const K_MAX = 0.8
const MU_MAX = K_MAX / 4 / 0.8 // puts κ = 4μ at 80% height on the right edge
const ADOPTED = 12
const RUNS = 300

type Lead = 0 | 1 // 0: double-click, 1: mail log
type Frame = { leads: Lead[]; found: number }

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function simulate(kappa: number, mu: number, seed: number) {
  let random = rng(seed)
  let leads: Lead[] = Array.from({ length: N }, () => 0)
  let found = -1
  let frames: Frame[] = [{ leads, found }]
  for (let round = 1; round <= ROUNDS; round++) {
    let next = leads.slice()
    for (let i = 0; i < N; i++) {
      let x = random()
      if (x < mu) {
        next[i] = leads[i] === 0 ? 1 : 0
      } else if (x < mu + kappa) {
        let onLog = 0
        for (let k = 0; k < 3; k++) {
          let j = Math.floor(random() * (N - 1))
          onLog += leads[j >= i ? j + 1 : j]
        }
        next[i] = (found >= 0 ? onLog > 0 : onLog >= 2) ? 1 : 0
      } else if (found < 0 && leads[i] === 1 && random() < P_FIND) {
        found = round
      }
    }
    leads = next
    frames.push({ leads, found })
  }
  return frames
}

function count(leads: Lead[]) {
  return leads.reduce<number>((sum, lead) => sum + lead, 0)
}

// Runs every seed from one point of the map. Seeds are fixed, so nearby points
// share their random draws and the curves bend smoothly as the dot moves.
function outcomes(kappa: number, mu: number) {
  let onHunch: number[][] = Array.from({ length: ROUNDS + 1 }, () => [])
  let found = 0
  let adopted = 0
  for (let seed = 1; seed <= RUNS; seed++) {
    let frames = simulate(kappa, mu, seed * 7919)
    frames.forEach((frame, r) => onHunch[r].push(N - count(frame.leads)))
    let last = frames[frames.length - 1]
    if (last.found >= 0) found++
    if (count(last.leads) >= ADOPTED) adopted++
  }
  let quantile = (values: number[], q: number) =>
    values.slice().sort((a, b) => a - b)[Math.floor(q * (values.length - 1))]
  return {
    mean: onHunch.map((v) => v.reduce((a, b) => a + b, 0) / v.length),
    low: onHunch.map((v) => quantile(v, 0.1)),
    high: onHunch.map((v) => quantile(v, 0.9)),
    found: found / RUNS,
    adopted: adopted / RUNS,
  }
}

// Map geometry, in a 600 × 360 box that stretches with its container. Text
// and the dot are HTML on top, so they keep their size.
const W = 600
const H = 360
const RX = 220
const RY = 160
const RAY_END = H - 0.8 * H
const T_P = 1 / Math.hypot(W / RX, (0.8 * H) / RY)
const PX = W * T_P
const PY = H - 0.8 * H * T_P
const TOP_X = 282
const CTRL = { x: 232, y: 150 }

type RegionKey = 'collective' | 'herding' | 'scattered' | 'stagnation'

const regions: Record<
  RegionKey,
  { name: string; description: string; home: [number, number] }
> = {
  collective: {
    name: 'Collective reasoning',
    description:
      'One agent’s result becomes an ingredient in another’s work. Other agents keep testing alternatives.',
    home: [0.55, 0.55],
  },
  herding: {
    name: 'Herding',
    description:
      'A promising lead recruits the agents who would otherwise have tested its rivals. The team loses its easiest way to discover it was wrong.',
    home: [0.9, 0.12],
  },
  scattered: {
    name: 'Scattered search',
    description:
      'Several leads stay open. A discovery in one workspace rarely reaches the agent who could use it.',
    home: [0.15, 0.75],
  },
  stagnation: {
    name: 'Stagnation',
    description:
      'Each agent keeps polishing its own early idea. Another hour buys more versions of the same few approaches.',
    home: [0.05, 0.3],
  },
}

const order: RegionKey[] = ['collective', 'herding', 'scattered', 'stagnation']

const boundary = Array.from({ length: 41 }, (_, i) => {
  let t = i / 40
  let s = 1 - t
  return {
    x: s * s * PX + 2 * s * t * CTRL.x + t * t * TOP_X,
    y: s * s * PY + 2 * s * t * CTRL.y,
  }
})

function boundaryX(y: number) {
  for (let i = 1; i < boundary.length; i++) {
    let a = boundary[i - 1]
    let b = boundary[i]
    if (y <= a.y && y >= b.y) {
      return a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x)
    }
  }
  return y > PY ? PX : TOP_X
}

function regionAt(u: number, v: number): RegionKey {
  let x = u * W
  let y = H - v * H
  if ((x / RX) ** 2 + ((y - H) / RY) ** 2 < 1) return 'stagnation'
  if (v < 0.8 * u) return 'herding'
  return x < boundaryX(y) ? 'scattered' : 'collective'
}

function clamp(n: number) {
  return Math.min(1, Math.max(0, n))
}

function subscribeReducedMotion(onChange: () => void) {
  let query = window.matchMedia('(prefers-reduced-motion: reduce)')
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )
}

// One colour per region, used for its patch on the map, its chip and the
// chart, so the curve always wears the colour of the region the dot is in.
const tones: Record<
  RegionKey,
  { fill: string; active: string; stroke: string; band: string; solid: string }
> = {
  collective: {
    fill: 'fill-turquoise/[0.08] dark:fill-aqua/[0.13]',
    active: 'fill-turquoise/[0.18] dark:fill-aqua/[0.24]',
    stroke: 'stroke-turquoise dark:stroke-aqua',
    band: 'fill-turquoise/15 dark:fill-aqua/25',
    solid: 'bg-turquoise dark:bg-aqua',
  },
  herding: {
    fill: 'fill-darkLavender/[0.08] dark:fill-lavender/[0.13]',
    active: 'fill-darkLavender/[0.18] dark:fill-lavender/[0.24]',
    stroke: 'stroke-darkLavender dark:stroke-lavender',
    band: 'fill-darkLavender/15 dark:fill-lavender/25',
    solid: 'bg-darkLavender dark:bg-lavender',
  },
  scattered: {
    fill: 'fill-amber-500/[0.08] dark:fill-amber-300/[0.13]',
    active: 'fill-amber-500/[0.18] dark:fill-amber-300/[0.24]',
    stroke: 'stroke-amber-600 dark:stroke-amber-300',
    band: 'fill-amber-500/15 dark:fill-amber-300/25',
    solid: 'bg-amber-600 dark:bg-amber-300',
  },
  stagnation: {
    fill: 'fill-ash/[0.10] dark:fill-zinc-400/[0.13]',
    active: 'fill-ash/[0.22] dark:fill-zinc-400/[0.24]',
    stroke: 'stroke-ash dark:stroke-zinc-400',
    band: 'fill-ash/15 dark:fill-zinc-400/25',
    solid: 'bg-ash dark:bg-zinc-400',
  },
}

function Meter({
  label,
  value,
  tone,
}: {
  label: string
  value: number
  tone: string
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
        <span className="font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
          {Math.round(value * 100)}%
        </span>
      </div>
      <div className="mt-1.5 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-700/60">
        <div
          className={clsx(
            'h-1.5 rounded-full transition-colors duration-300 motion-reduce:transition-none',
            tone,
          )}
          style={{ width: `${value * 100}%` }}
        />
      </div>
    </div>
  )
}

// Chart box, stretched like the map; lines keep their width.
const CW = 600
const CH = 200

function chartPoint(value: number, r: number) {
  return `${((r / ROUNDS) * CW).toFixed(1)} ${((1 - value / N) * CH).toFixed(1)}`
}

function curve(values: number[]) {
  return values
    .map((value, r) => `${r ? 'L' : 'M'}${chartPoint(value, r)}`)
    .join(' ')
}

function band(low: number[], high: number[]) {
  let top = high.map((value, r) => chartPoint(value, r))
  let bottom = low.map((value, r) => chartPoint(value, r)).reverse()
  return `M${top.join(' L')} L${bottom.join(' L')} Z`
}

export default function PhaseMap() {
  let plotRef = useRef<HTMLDivElement>(null)
  let glide = useRef(0)
  let reducedMotion = usePrefersReducedMotion()
  let [point, setPoint] = useState<[number, number]>(regions.collective.home)
  let [dragging, setDragging] = useState(false)

  let [u, v] = point
  let kappa = u * K_MAX
  let mu = v * MU_MAX
  let region = regionAt(u, v)
  let result = useMemo(() => outcomes(kappa, mu), [kappa, mu])
  let end = result.mean[ROUNDS]

  useEffect(() => () => cancelAnimationFrame(glide.current), [])

  // Chips glide the dot, so the curve visibly bends on the way.
  function glideTo(target: [number, number]) {
    cancelAnimationFrame(glide.current)
    if (reducedMotion) return setPoint(target)
    let from = point
    let start = performance.now()
    let step = (now: number) => {
      let t = Math.min(1, (now - start) / 500)
      let e = 1 - (1 - t) ** 3
      setPoint([
        from[0] + (target[0] - from[0]) * e,
        from[1] + (target[1] - from[1]) * e,
      ])
      if (t < 1) glide.current = requestAnimationFrame(step)
    }
    glide.current = requestAnimationFrame(step)
  }

  function moveTo(clientX: number, clientY: number) {
    let box = plotRef.current?.getBoundingClientRect()
    if (!box) return
    setPoint([
      clamp((clientX - box.left) / box.width),
      clamp(1 - (clientY - box.top) / box.height),
    ])
  }

  function onKeyDown(event: React.KeyboardEvent) {
    let step = event.shiftKey ? 0.1 : 0.02
    let delta: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    }
    let d = delta[event.key]
    if (!d) return
    event.preventDefault()
    setPoint(([pu, pv]) => [clamp(pu + d[0]), clamp(pv + d[1])])
  }

  let tone = tones[region]
  let patches: [RegionKey, string][] = [
    [
      'scattered',
      `M0 0 H${TOP_X} Q${CTRL.x} ${CTRL.y} ${PX} ${PY} A${RX} ${RY} 0 0 0 0 ${H - RY} Z`,
    ],
    [
      'collective',
      `M${TOP_X} 0 H${W} V${RAY_END} L${PX} ${PY} Q${CTRL.x} ${CTRL.y} ${TOP_X} 0 Z`,
    ],
    [
      'herding',
      `M${PX} ${PY} L${W} ${RAY_END} V${H} H${RX} A${RX} ${RY} 0 0 0 ${PX} ${PY} Z`,
    ],
    ['stagnation', `M0 ${H - RY} A${RX} ${RY} 0 0 1 ${RX} ${H} H0 Z`],
  ]

  return (
    <figure className="not-prose my-10 rounded-2xl border border-zinc-200 p-5 sm:p-8 lg:-mx-24 dark:border-zinc-700/60">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Move the swarm to a region"
      >
        {order.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={region === key}
            onClick={() => glideTo(regions[key].home)}
            className={clsx(
              'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors motion-reduce:transition-none',
              region === key
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700',
            )}
          >
            <span className={clsx('size-2 rounded-full', tones[key].solid)} />
            {regions[key].name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-x-8 gap-y-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            Phase map
          </p>
          <div className="mt-2 grid grid-cols-[auto_1fr] gap-x-2">
            <p className="rotate-180 self-center text-[11px] text-zinc-500 [writing-mode:vertical-rl] dark:text-zinc-400">
              Exploration →
            </p>
            <div
              ref={plotRef}
              className="relative aspect-[4/3] touch-none select-none overflow-hidden rounded-lg ring-1 ring-zinc-200 sm:aspect-[5/3] dark:ring-zinc-700/60"
              onPointerDown={(event) => {
                cancelAnimationFrame(glide.current)
                event.currentTarget.setPointerCapture(event.pointerId)
                setDragging(true)
                moveTo(event.clientX, event.clientY)
              }}
              onPointerMove={(event) =>
                dragging && moveTo(event.clientX, event.clientY)
              }
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
            >
              <svg
                viewBox={`0 0 ${W} ${H}`}
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {patches.map(([key, d]) => (
                  <path
                    key={key}
                    d={d}
                    className={clsx(
                      'transition-[fill] duration-300 motion-reduce:transition-none',
                      region === key ? tones[key].active : tones[key].fill,
                    )}
                  />
                ))}
                <path
                  d={`M${TOP_X} 0 Q${CTRL.x} ${CTRL.y} ${PX} ${PY} M0 ${H - RY} A${RX} ${RY} 0 0 1 ${RX} ${H}`}
                  fill="none"
                  className="stroke-zinc-400 dark:stroke-zinc-500"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={`M${PX} ${PY} L${W} ${RAY_END}`}
                  fill="none"
                  className="stroke-zinc-800 dark:stroke-zinc-200"
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {(
                [
                  ['scattered', 'left-[3%] top-[4%]'],
                  ['collective', 'right-[3%] top-[4%] text-right'],
                  ['herding', 'bottom-[5%] left-[50%]'],
                  ['stagnation', 'bottom-[5%] left-[3%]'],
                ] as const
              ).map(([key, position]) => (
                <span
                  key={key}
                  className={clsx(
                    'pointer-events-none absolute text-xs transition-colors',
                    position,
                    region === key
                      ? 'font-semibold text-zinc-900 dark:text-zinc-50'
                      : 'font-medium text-zinc-500 dark:text-zinc-400',
                  )}
                >
                  {regions[key].name}
                </span>
              ))}

              <div
                role="slider"
                tabIndex={0}
                aria-label="Swarm settings"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(u * 100)}
                aria-valuetext={`${regions[region].name}: reinforcement ${Math.round(u * 100)}%, exploration ${Math.round(v * 100)}%`}
                onKeyDown={onKeyDown}
                className="absolute size-4 -translate-x-1/2 translate-y-1/2 cursor-grab rounded-full bg-zinc-900 shadow outline-none ring-4 ring-white/90 focus-visible:ring-zinc-400 dark:bg-white dark:ring-zinc-900/90"
                style={{ left: `${u * 100}%`, bottom: `${v * 100}%` }}
              />
            </div>
            <div />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="h-px w-4 bg-zinc-800 dark:bg-zinc-200" />
                Tipping point
                <span className="ml-2 w-4 border-t border-dashed border-zinc-400 dark:border-zinc-500" />
                Conjectured
              </span>
              <span>Social reinforcement →</span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 whitespace-nowrap text-xs">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">
              Agents still on the wrong cause
            </span>
            <span className="font-mono tabular-nums text-zinc-500">
              {end.toFixed(1)} of {N} at round {ROUNDS}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-[auto_1fr] gap-x-2">
            <div className="flex flex-col justify-between text-right font-mono text-[11px] leading-none text-zinc-500">
              <span>{N}</span>
              <span>{N / 2}</span>
              <span>0</span>
            </div>
            <div
              className="relative aspect-[2/1] sm:aspect-[5/3]"
              aria-hidden="true"
            >
              <svg
                viewBox={`0 0 ${CW} ${CH}`}
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible"
              >
                <path
                  d={`M0 0H${CW} M0 ${CH / 2}H${CW} M0 ${CH}H${CW}`}
                  className="stroke-zinc-200 dark:stroke-zinc-700/70"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={band(result.low, result.high)}
                  className={clsx(
                    'transition-[fill] duration-300 motion-reduce:transition-none',
                    tone.band,
                  )}
                />
                <path
                  d={curve(result.mean)}
                  fill="none"
                  className={clsx(
                    'transition-[stroke] duration-300 motion-reduce:transition-none',
                    tone.stroke,
                  )}
                  strokeWidth={2.25}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>
            <div />
            <div className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span
                    className={clsx('h-0.5 w-4 rounded-full', tone.solid)}
                  />
                  Average of {RUNS} runs
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className={clsx(
                      'h-2.5 w-4 rounded-sm opacity-25',
                      tone.solid,
                    )}
                  />
                  Middle 80%
                </span>
              </span>
              <span>Rounds →</span>
            </div>
          </div>
        </div>

        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <span className={clsx('size-2 rounded-full', tone.solid)} />
            {regions[region].name}
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {regions[region].description}
          </p>
        </div>

        <div className="grid content-start gap-4">
          <Meter
            label="Runs where an agent found the right cause"
            value={result.found}
            tone={tone.solid}
          />
          <Meter
            label={`Runs where ${ADOPTED}+ of ${N} agents got it right`}
            value={result.adopted}
            tone={tone.solid}
          />
        </div>
      </div>

      <div className="mt-8 border-t border-zinc-200 pt-5 dark:border-zinc-700/60">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            Sixteen agents, one bug.
          </span>{' '}
          A customer got two confirmation emails for one order. Every agent
          starts on the wrong cause, a double-click. The right cause is a mail
          retry, which only an agent reading the mail log can reproduce. Each
          round, an agent switches causes, copies what most of three peers are
          doing, or keeps digging, at the rates the dot sets.
        </p>
        <figcaption className="mt-3 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
          Drag the dot to move the swarm. The chart averages {RUNS} runs of{' '}
          {ROUNDS} rounds from that point. Only the solid line on the map comes
          from the model below; the other boundaries are conjecture.
        </figcaption>
      </div>
    </figure>
  )
}
