import { ReactNode } from 'react'

interface Bar {
  label: string
  value: number
  // What to print, when it isn't the bare number.
  display?: string
  note?: string
  // Highlighted bars carry the point of the chart, the others are context.
  highlight?: boolean
}

export default function BarList({
  title,
  bars,
  max,
  children,
}: {
  title: string
  bars: Bar[]
  max?: number
  children?: ReactNode
}) {
  const top = max ?? Math.max(...bars.map((bar) => bar.value))

  return (
    <figure className="not-prose my-8 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700/50 dark:bg-zinc-900">
      <div className="mb-4 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
        {title}
      </div>
      <ul className="space-y-3">
        {bars.map((bar) => (
          <li key={bar.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="text-zinc-700 dark:text-zinc-300">
                {bar.label}
                {bar.note && (
                  <span className="ml-2 text-xs text-zinc-500 dark:text-zinc-400">
                    {bar.note}
                  </span>
                )}
              </span>
              <span className="shrink-0 font-semibold text-zinc-800 tabular-nums dark:text-zinc-200">
                {bar.display ?? bar.value}
              </span>
            </div>
            <div className="mt-1 h-2 w-full">
              <div
                className={`h-full rounded-r-sm ${
                  bar.highlight
                    ? 'bg-darkLavender dark:bg-lavender'
                    : 'bg-zinc-300 dark:bg-zinc-600'
                }`}
                style={{ width: `${(bar.value / top) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      {children && (
        <figcaption className="mt-4 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 [&_a]:underline [&>p]:m-0">
          {children}
        </figcaption>
      )}
    </figure>
  )
}
