interface PredictionListItem {
  n: number
  title: string
  anchor: string
  confidence: number
}

interface PredictionListGroup {
  title: string
  items: PredictionListItem[]
}

// Every open prediction at a glance, each linking to its section.
export default function PredictionList({
  groups,
}: {
  groups: PredictionListGroup[]
}) {
  return (
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-700/50 dark:bg-zinc-900">
      {groups.map((group) => (
        <section key={group.title}>
          <div className="border-y border-zinc-100 bg-zinc-50 px-5 py-2 text-xs font-semibold tracking-wider text-zinc-500 uppercase in-[section:first-child]:border-t-0 dark:border-zinc-800 dark:bg-zinc-800/40 dark:text-zinc-400">
            {group.title}
          </div>
          <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {group.items.map((item) => (
              <li key={item.n}>
                <a
                  href={`#${item.anchor}`}
                  className="flex items-center gap-4 px-5 py-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                >
                  <span className="min-w-0 flex-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                    <span className="mr-1.5 text-zinc-500 tabular-nums dark:text-zinc-400">
                      {item.n}.
                    </span>
                    {item.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-2 w-28 shrink-0 overflow-hidden rounded-full bg-zinc-200 sm:block dark:bg-zinc-700"
                  >
                    <span
                      className="block h-full rounded-full bg-darkLavender dark:bg-lavender"
                      style={{ width: `${item.confidence}%` }}
                    />
                  </span>
                  <span className="w-10 shrink-0 text-right text-sm font-semibold text-zinc-800 tabular-nums dark:text-zinc-200">
                    {item.confidence}%
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
