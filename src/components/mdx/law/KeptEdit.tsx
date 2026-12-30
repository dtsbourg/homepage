'use client'

import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { Line, type Part } from './MissedEdit'
import { Frame, tone } from './shared'

// L. 861-5 of the housing code, 1°, in the version in force since
// 3 December 2021 and the version due on 1 January 2028, against L. 822-2.
// Wording from the LEGI archive of 8 November 2026.

const find =
  'les deux premiers alinéas de l’article L. 512-2 du code de la sécurité sociale'

const put = {
  before: {
    parts: [
      { kind: 'same', text: 'l’article ' },
      {
        kind: 'gone',
        text: '4 de l’ordonnance n° 2002-149 du 7 février 2002 relative à l’extension et la généralisation des prestations familiales et à la protection sociale dans la collectivité départementale de Mayotte',
      },
    ] as Part[],
  },
  after: {
    parts: [
      { kind: 'same', text: 'l’article ' },
      { kind: 'new', text: 'L. 755-35 du code de la sécurité sociale' },
    ] as Part[],
  },
}

const target = [
  {
    text: '2° Les personnes de nationalité étrangère remplissant les conditions prévues ',
  },
  { text: 'au premier alinéa', mark: true },
  {
    text: ' de l’article L. 512-2 du code de la sécurité sociale.\n3° Les personnes de nationalité étrangère remplissant les conditions prévues ',
  },
  { text: 'au deuxième alinéa', mark: true },
  { text: ' du même article L. 512-2, à l’exception…' },
]

const text = {
  en: {
    title: 'A rewrite that keeps the bug.',
    caption:
      'Article L. 861-5 adapts the housing aid rules for Mayotte. Its 1° in two versions, then the national article it edits. Struck words leave in 2028; shaded words arrive.',
    where: 'For Mayotte, article L. 861-5, 1°, editing L. 822-2',
    find: 'Find',
    unchanged: 'Unchanged in the 2028 version',
    replace: 'Replace',
    before: 'Since December 2021',
    after: 'From 1 January 2028',
    target: 'National text, article L. 822-2, I, since 1 July 2026',
    status:
      'The words to find left on 1 July 2026. The 2028 version changes what goes in, and still looks for them.',
  },
  fr: {
    title: 'Une réécriture qui garde le bug.',
    caption:
      'L’article L. 861-5 adapte à Mayotte les règles d’aide au logement. Voici son 1° en deux versions, puis l’article national qu’il modifie. Les mots barrés disparaissent en 2028 ; les mots surlignés arrivent.',
    where: 'Pour Mayotte, article L. 861-5, 1°, modifiant L. 822-2',
    find: 'Chercher',
    unchanged: 'Inchangé dans la version de 2028',
    replace: 'Remplacer',
    before: 'Depuis décembre 2021',
    after: 'À partir du 1er janvier 2028',
    target: 'Texte national, article L. 822-2, I, depuis le 1er juillet 2026',
    status:
      'Les mots à chercher ont disparu le 1er juillet 2026. La version de 2028 change ce qu’on insère, et les cherche toujours.',
  },
}

export default function KeptEdit({ locale = 'en' }: { locale?: Locale }) {
  let t = text[locale]
  let rows = [
    { mark: '−', label: t.before, parts: put.before.parts },
    { mark: '+', label: t.after, parts: put.after.parts },
  ]

  return (
    <Frame title={t.title} caption={t.caption}>
      <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
        <p className={clsx('text-xs', tone.faint)}>{t.where}</p>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
          <dt className={tone.faint}>{t.find}</dt>
          <dd lang="fr" className={clsx('font-medium', tone.ink)}>
            <span className="bg-turquoise/20 dark:bg-aqua/25">{find}</span>
            <span
              className={clsx('mt-1 block text-xs font-normal', tone.faint)}
            >
              {t.unchanged}
            </span>
          </dd>
          <dt className={tone.faint}>{t.replace}</dt>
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

      <p className={clsx('mt-6 text-xs', tone.faint)}>{t.target}</p>
      <p
        lang="fr"
        className={clsx(
          'mt-2 border-y border-zinc-100 py-3 text-sm leading-6 whitespace-pre-line dark:border-zinc-800',
          tone.ink,
        )}
      >
        {target.map((piece, k) => (
          <span
            key={k}
            className={clsx(
              piece.mark && 'rounded-xs bg-amber-500/15 dark:bg-amber-300/20',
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
        {t.status}
      </p>
    </Frame>
  )
}
