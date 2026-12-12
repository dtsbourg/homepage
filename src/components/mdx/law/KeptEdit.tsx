'use client'

import clsx from 'clsx'
import { Line, type Part } from './MissedEdit'
import { Frame, tone } from './shared'

// L. 861-5 of the housing code, 1°, in the version in force since
// 3 December 2021 and the version due on 1 January 2028, against L. 822-2.
// Wording from the LEGI archive of 8 November 2026.

const find =
  'les deux premiers alinéas de l’article L. 512-2 du code de la sécurité sociale'

const put = {
  before: {
    label: 'Since December 2021',
    parts: [
      { kind: 'same', text: 'l’article ' },
      {
        kind: 'gone',
        text: '4 de l’ordonnance n° 2002-149 du 7 février 2002 relative à l’extension et la généralisation des prestations familiales et à la protection sociale dans la collectivité départementale de Mayotte',
      },
    ] as Part[],
  },
  after: {
    label: 'From 1 January 2028',
    parts: [
      { kind: 'same', text: 'l’article ' },
      { kind: 'new', text: 'L. 755-35 du code de la sécurité sociale' },
    ] as Part[],
  },
}

const target = [
  {
    text: '2° Les personnes de nationalité étrangère remplissant les conditions prévues ',
  },
  { text: 'au premier alinéa', mark: true },
  {
    text: ' de l’article L. 512-2 du code de la sécurité sociale.\n3° Les personnes de nationalité étrangère remplissant les conditions prévues ',
  },
  { text: 'au deuxième alinéa', mark: true },
  { text: ' du même article L. 512-2, à l’exception…' },
]

export default function KeptEdit() {
  let rows = [
    { mark: '−', label: put.before.label, parts: put.before.parts },
    { mark: '+', label: put.after.label, parts: put.after.parts },
  ]

  return (
    <Frame
      title="A rewrite that keeps the bug."
      caption="Article L. 861-5 adapts the housing aid rules for Mayotte. Its 1° in two versions, then the national article it edits. Struck words leave in 2028; shaded words arrive."
    >
      <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
        <p className={clsx('text-xs', tone.faint)}>
          For Mayotte, article L. 861-5, 1°, editing L. 822-2
        </p>
        <dl className="mt-3 grid grid-cols-[4.5rem_1fr] gap-y-2 text-sm">
          <dt className={tone.faint}>Find</dt>
          <dd lang="fr" className={clsx('font-medium', tone.ink)}>
            <span className="bg-turquoise/20 dark:bg-aqua/25">{find}</span>
            <span
              className={clsx('mt-1 block text-xs font-normal', tone.faint)}
            >
              Unchanged in the 2028 version
            </span>
          </dd>
          <dt className={tone.faint}>Replace</dt>
          <dd className="divide-y divide-zinc-200 dark:divide-zinc-700/60">
            {rows.map((row) => (
              <div
                key={row.mark}
                className="grid grid-cols-[1.25rem_1fr] gap-x-2 py-2 first:pt-0 last:pb-0"
              >
                <span
                  className={clsx('font-mono', tone.faint)}
                  aria-hidden="true"
                >
                  {row.mark}
                </span>
                <span>
                  <span className={clsx('block text-xs', tone.faint)}>
                    {row.label}
                  </span>
                  <span lang="fr" className={clsx('mt-0.5 block', tone.soft)}>
                    <Line parts={row.parts} />
                  </span>
                </span>
              </div>
            ))}
          </dd>
        </dl>
      </div>

      <p className={clsx('mt-6 text-xs', tone.faint)}>
        National text, article L. 822-2, I, since 1 July 2026
      </p>
      <p
        lang="fr"
        className={clsx(
          'mt-2 whitespace-pre-line border-y border-zinc-100 py-3 text-sm leading-6 dark:border-zinc-800',
          tone.ink,
        )}
      >
        {target.map((piece, k) => (
          <span
            key={k}
            className={clsx(
              piece.mark && 'rounded-sm bg-amber-500/15 dark:bg-amber-300/20',
            )}
          >
            {piece.text}
          </span>
        ))}
      </p>

      <p
        className={clsx(
          'mt-6 flex items-start gap-2 text-sm font-semibold',
          tone.ink,
        )}
      >
        <span
          className={clsx(
            'mt-1.5 size-2 flex-none rounded-full',
            tone.holeSolid,
          )}
        />
        The words to find left on 1 July 2026. The 2028 version changes what
        goes in, and still looks for them.
      </p>
    </Frame>
  )
}
