'use client'

import { useEffect, useRef } from 'react'

import { TAPE_FONTS } from './fonts'
import { SKELETONS } from './skeletons'

// The tape letters only matter once the figures run, so their stylesheet is
// added after the page has rendered instead of holding it back.
function loadTapeFonts() {
  if (document.querySelector('link[data-tape-fonts]')) return
  let link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = TAPE_FONTS
  link.dataset.tapeFonts = ''
  document.head.append(link)
}

// Loads the measured data and the figure code, then mounts every WeightsFigure in the article.
// Rendered once, after the last figure.
export default function WeightsRuntime() {
  let ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadTapeFonts()

    let cleanup: (() => void) | undefined
    let cancelled = false
    let root =
      ref.current?.closest<HTMLElement>('[data-mdx-content]') ?? document.body

    Promise.all([
      import('./runtime'),
      fetch('/articles/installed-not-trained/data.json').then((r) => {
        if (!r.ok) throw new Error(`${r.status} fetching figure data`)
        return r.json()
      }),
    ])
      .then(([runtime, data]) => {
        if (!cancelled) cleanup = runtime.mount(root, data, SKELETONS)
      })
      .catch((error) => console.error('Figures could not load', error))

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <div ref={ref} className="wi not-prose">
      <div className="tip" id="tip" hidden />
    </div>
  )
}
