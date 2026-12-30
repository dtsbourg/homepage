import { type Locale } from '@/lib/site'
import { Verdict, VerdictIcon, verdicts } from './verdict'

interface ScorecardItem {
  n: number
  title: string
  anchor: string
  confidence: number
  verdict: Verdict
  note?: string
}

const order: Verdict[] = ['true', 'partial', 'false', 'unresolvable']

export default function PredictionScorecard({
  items,
  locale = 'en',
}: {
  items: ScorecardItem[]
  locale?: Locale
}) {
  return (
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700/50">
      {/* Counts */}
      <div className="grid grid-cols-2 gap-px bg-zinc-200 sm:grid-cols-4 dark:bg-zinc-700/50">
        {order.map((verdict) => {
          const v = verdicts[verdict]
          const count = items.filter((item) => item.verdict === verdict).length
          return (
            <div key={verdict} className="bg-white px-5 py-4 dark:bg-zinc-900">
              <div
                className={`text-4xl leading-none font-semibold tabular-nums ${v.text}`}
              >
                {count}
              </div>
              <div className="mt-2 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {v.label[locale]}
              </div>
            </div>
          )
        })}
      </div>

      {/* One segment per prediction, in order */}
      <div className="flex gap-1 border-y border-zinc-200 bg-zinc-50/50 px-5 py-3 dark:border-zinc-700/50 dark:bg-zinc-800/30">
        {items.map((item) => (
          <a
            key={item.n}
            href={`#${item.anchor}`}
            title={`${item.n}. ${item.title}${locale === 'fr' ? ' :' : ':'} ${verdicts[item.verdict].label[locale]}`}
            className={`flex h-7 flex-1 items-center justify-center rounded-sm text-xs font-semibold text-white tabular-nums transition-opacity hover:opacity-80 dark:text-zinc-900 ${verdicts[item.verdict].solid}`}
          >
            {item.n}
          </a>
        ))}
      </div>

      {/* Rows */}
      <ul className="divide-y divide-zinc-100 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
        {items.map((item) => {
          const v = verdicts[item.verdict]
          return (
            <li key={item.n}>
              <a
                href={`#${item.anchor}`}
                className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              >
                <VerdictIcon verdict={item.verdict} className="h-6 w-6" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    <span className="mr-1.5 text-zinc-400 tabular-nums dark:text-zinc-500">
                      {item.n}.
                    </span>
                    {item.title}
                  </span>
                  {item.note && (
                    <span className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                      {item.note}
                    </span>
                  )}
                </span>
                <span className="hidden shrink-0 text-xs text-zinc-400 tabular-nums sm:block dark:text-zinc-500">
                  {locale === 'fr'
                    ? `annoncé à ${item.confidence} %`
                    : `said ${item.confidence}%`}
                </span>
                <span
                  className={`w-28 shrink-0 rounded-full px-2.5 py-1 text-center text-xs font-semibold ${v.soft} ${v.text}`}
                >
                  {v.label[locale]}
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

interface Stat {
  value: string
  label: string
  against?: string
}

// A row of headline numbers, each with the figure it should be read against.
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <div className="not-prose my-8 grid gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 sm:grid-cols-3 dark:border-zinc-700/50 dark:bg-zinc-700/50">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white px-5 py-4 dark:bg-zinc-900">
          <div className="text-3xl leading-none font-semibold text-zinc-900 tabular-nums dark:text-zinc-100">
            {stat.value}
          </div>
          <div className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {stat.label}
          </div>
          {stat.against && (
            <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {stat.against}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
