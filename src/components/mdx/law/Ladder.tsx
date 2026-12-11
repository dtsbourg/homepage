import clsx from 'clsx'
import { Frame, tone } from './shared'

// Bommarito's five levels, with what this series found at each.
const levels = [
  {
    level: 0,
    name: 'The source',
    question: 'Is this the text that was signed?',
    method: 'Compare with the Journal officiel',
    found: 'Not yet automated',
  },
  {
    level: 1,
    name: 'The structure',
    question: 'Does each edit find its words, each reference its article?',
    method: 'A program that compares words',
    found: '61 broken edits, about 1,900 dead references',
  },
  {
    level: 2,
    name: 'The numbers',
    question: 'Does every value get exactly one rule?',
    method: 'A solver',
    found: '22 gaps, in the first article',
  },
  {
    level: 3,
    name: 'Rules you can run',
    question: 'Does a property hold for everyone?',
    method: 'Proofs in Lean',
    found: 'Two rules proved; one category that does nothing',
  },
  {
    level: 4,
    name: 'Judgment',
    question: 'What does the text mean in this case?',
    method: 'Courts',
    found: 'Out of reach',
  },
]

export default function Ladder() {
  return (
    <Frame
      title="Five levels."
      caption="From Michael Bommarito’s essay, with what this series found at each."
    >
      <ol className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {levels.map((row) => (
          <li
            key={row.level}
            className={clsx(
              'grid grid-cols-[2rem_1fr] gap-x-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[2rem_1fr_14rem] sm:gap-x-5',
              row.level === 4 && 'opacity-60',
            )}
          >
            <span
              className={clsx(
                'flex size-7 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold tabular-nums dark:bg-zinc-800',
                tone.ink,
              )}
            >
              {row.level}
            </span>
            <div>
              <p className={clsx('text-sm font-semibold', tone.ink)}>
                {row.name}
              </p>
              <p className={clsx('mt-0.5 text-sm', tone.soft)}>
                {row.question}
              </p>
              <p className={clsx('mt-1 text-xs', tone.faint)}>{row.method}</p>
            </div>
            <p
              className={clsx(
                'col-start-2 mt-2 text-sm sm:col-start-3 sm:mt-0',
                tone.ink,
              )}
            >
              {row.found}
            </p>
          </li>
        ))}
      </ol>
    </Frame>
  )
}
