import { ReactNode } from 'react'
import { type Locale } from '@/lib/site'

export type Verdict = 'true' | 'partial' | 'false' | 'unresolvable'

interface VerdictStyle {
  label: Record<Locale, string>
  // Outcome used for scoring: 1, 0.5, 0, or null when it cannot be scored.
  score: number | null
  text: string
  solid: string
  soft: string
  border: string
  icon: ReactNode
}

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 3,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export const verdicts: Record<Verdict, VerdictStyle> = {
  true: {
    label: { en: 'True', fr: 'Vrai' },
    score: 1,
    text: 'text-emerald-700 dark:text-emerald-300',
    solid: 'bg-emerald-500 dark:bg-emerald-400',
    soft: 'bg-emerald-500/10 dark:bg-emerald-400/10',
    border: 'border-emerald-500/40 dark:border-emerald-400/30',
    icon: <polyline points="5,12.5 10,17.5 19,7" {...stroke} />,
  },
  partial: {
    label: { en: 'Partial', fr: 'Partiel' },
    score: 0.5,
    text: 'text-amber-700 dark:text-amber-300',
    solid: 'bg-amber-500 dark:bg-amber-400',
    soft: 'bg-amber-500/10 dark:bg-amber-400/10',
    border: 'border-amber-500/40 dark:border-amber-400/30',
    icon: <line x1="6" y1="12" x2="18" y2="12" {...stroke} />,
  },
  false: {
    label: { en: 'False', fr: 'Faux' },
    score: 0,
    text: 'text-rose-700 dark:text-rose-300',
    solid: 'bg-rose-500 dark:bg-rose-400',
    soft: 'bg-rose-500/10 dark:bg-rose-400/10',
    border: 'border-rose-500/40 dark:border-rose-400/30',
    icon: (
      <>
        <line x1="7" y1="7" x2="17" y2="17" {...stroke} />
        <line x1="17" y1="7" x2="7" y2="17" {...stroke} />
      </>
    ),
  },
  unresolvable: {
    label: { en: 'Unresolvable', fr: 'Invérifiable' },
    score: null,
    text: 'text-zinc-600 dark:text-zinc-300',
    solid: 'bg-zinc-400 dark:bg-zinc-500',
    soft: 'bg-zinc-500/10 dark:bg-zinc-400/10',
    border: 'border-zinc-400/50 dark:border-zinc-500/40',
    icon: (
      <>
        <path
          d="M8.5 9a3.5 3.5 0 1 1 5.2 3.1c-1 .6-1.7 1.3-1.7 2.4"
          {...stroke}
        />
        <line x1="12" y1="18.5" x2="12" y2="18.6" {...stroke} />
      </>
    ),
  },
}

export function VerdictIcon({
  verdict,
  className = 'h-8 w-8',
}: {
  verdict: Verdict
  className?: string
}) {
  const v = verdicts[verdict]
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full text-white dark:text-zinc-900 ${v.solid} ${className}`}
    >
      <svg className="h-[60%] w-[60%]" viewBox="0 0 24 24" aria-hidden="true">
        {v.icon}
      </svg>
    </span>
  )
}
