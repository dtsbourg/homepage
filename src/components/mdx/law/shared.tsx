'use client'

import { useRef } from 'react'
import clsx from 'clsx'

// Pieces shared by the three figures of "A hole in the law".

export function Frame({
  children,
  title,
  caption,
}: {
  children: React.ReactNode
  title: string
  caption: React.ReactNode
}) {
  return (
    <figure className="not-prose my-10 rounded-2xl border border-zinc-200 p-5 sm:p-8 lg:-mx-12 dark:border-zinc-700/60">
      {children}
      <figcaption className="mt-8 border-t border-zinc-200 pt-5 text-sm text-zinc-600 dark:border-zinc-700/60 dark:text-zinc-400">
        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </span>{' '}
        {caption}
      </figcaption>
    </figure>
  )
}

export function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={clsx(
        'rounded-full px-3 py-1 text-xs font-medium transition-colors motion-reduce:transition-none',
        pressed
          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700',
      )}
    >
      {children}
    </button>
  )
}

export function PageButton({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void
  disabled: boolean
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full text-sm text-zinc-700 ring-1 ring-zinc-200 transition-colors hover:bg-zinc-100 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent dark:text-zinc-300 dark:ring-zinc-700 dark:hover:bg-zinc-800"
    >
      {children}
    </button>
  )
}

// A value on a horizontal axis, set by dragging anywhere on the plot or with
// the arrow keys. `touch-action: pan-y` keeps the page scrollable on phones.
export function useScrub({
  min,
  max,
  step,
  value,
  onChange,
}: {
  min: number
  max: number
  step: number
  value: number
  onChange: (value: number) => void
}) {
  let box = useRef<HTMLDivElement>(null)
  let dragging = useRef(false)
  let clamp = (n: number) => Math.min(max, Math.max(min, n))

  function moveTo(clientX: number) {
    let rect = box.current?.getBoundingClientRect()
    if (!rect) return
    onChange(clamp(min + ((clientX - rect.left) / rect.width) * (max - min)))
  }

  return {
    plot: {
      ref: box,
      onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
        event.currentTarget.setPointerCapture(event.pointerId)
        dragging.current = true
        moveTo(event.clientX)
      },
      onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
        if (dragging.current) moveTo(event.clientX)
      },
      onPointerUp() {
        dragging.current = false
      },
      onPointerCancel() {
        dragging.current = false
      },
    },
    handle: {
      role: 'slider' as const,
      tabIndex: 0,
      'aria-valuemin': min,
      'aria-valuemax': max,
      'aria-valuenow': Math.round(value),
      onKeyDown(event: React.KeyboardEvent) {
        let size = step * (event.shiftKey ? 5 : 1)
        let target: Record<string, number> = {
          ArrowLeft: value - size,
          ArrowDown: value - size,
          ArrowRight: value + size,
          ArrowUp: value + size,
          Home: min,
          End: max,
        }
        if (!(event.key in target)) return
        event.preventDefault()
        onChange(clamp(target[event.key]))
      },
    },
  }
}

export const tone = {
  covered: 'bg-turquoise/[0.12] dark:bg-aqua/[0.16]',
  solid: 'bg-turquoise dark:bg-aqua',
  hole: 'bg-amber-500/25 dark:bg-amber-300/25',
  holeSolid: 'bg-amber-600 dark:bg-amber-300',
  ink: 'text-zinc-900 dark:text-zinc-100',
  soft: 'text-zinc-600 dark:text-zinc-400',
  faint: 'text-zinc-500 dark:text-zinc-400',
}

export function Handle({
  left,
  label,
  valueText,
  ...handle
}: {
  left: number
  label: string
  valueText: string
} & ReturnType<typeof useScrub>['handle']) {
  return (
    <div
      {...handle}
      aria-label={label}
      aria-valuetext={valueText}
      className="absolute inset-y-0 z-10 w-px cursor-ew-resize bg-zinc-900 outline-none dark:bg-zinc-100 [&:focus-visible>span]:ring-zinc-400"
      style={{ left: `${left}%` }}
    >
      <span className="absolute -bottom-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-zinc-900 shadow ring-4 ring-white dark:bg-white dark:ring-zinc-900" />
    </div>
  )
}
