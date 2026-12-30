'use client'

import { useState } from 'react'
import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { Chip, Frame, tone } from './shared'

// Edits written into one article, set against the sentence they edit.
// Wording from the LEGI archive of 8 November 2026.

export type Part = { kind: 'same' | 'gone' | 'new'; text: string }

// Word-level diff (longest common subsequence over words and spaces), with
// short shared runs inside a change folded into it so the change reads whole.
type Op = { op: 'same' | 'del' | 'ins'; text: string }

export function diff(before: string, after: string): [Part[], Part[]] {
  let a = before.split(/(\s+)/)
  let b = after.split(/(\s+)/)
  let lcs = Array.from({ length: a.length + 1 }, () =>
    new Array<number>(b.length + 1).fill(0),
  )
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      lcs[i][j] =
        a[i] === b[j]
          ? lcs[i + 1][j + 1] + 1
          : Math.max(lcs[i + 1][j], lcs[i][j + 1])
  let ops: Op[] = []
  let push = (op: Op['op'], text: string) => {
    let last = ops[ops.length - 1]
    if (last?.op === op) last.text += text
    else ops.push({ op, text })
  }
  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      push('same', a[i++])
      j++
    } else if (
      j < b.length &&
      (i === a.length || lcs[i][j + 1] >= lcs[i + 1][j])
    ) {
      push('ins', b[j++])
    } else {
      push('del', a[i++])
    }
  }
  let words = (text: string) => text.split(/\s+/).filter(Boolean).length
  let left: Part[] = []
  let right: Part[] = []
  ops.forEach((o, k) => {
    let inside =
      o.op === 'same' &&
      k > 0 &&
      k < ops.length - 1 &&
      words(o.text) <= 3 &&
      ops[k - 1].op !== 'same' &&
      ops[k + 1].op !== 'same'
    if (o.op === 'same' && !inside) {
      left.push({ kind: 'same', text: o.text })
      right.push({ kind: 'same', text: o.text })
    } else {
      if (o.op !== 'ins') left.push({ kind: 'gone', text: o.text })
      if (o.op !== 'del') right.push({ kind: 'new', text: o.text })
    }
  })
  return [left, right]
}

// Render a diffed line, shading the span that spells out `find`.
export function Line({ parts, find }: { parts: Part[]; find?: string }) {
  let text = parts.map((p) => p.text).join('')
  let start = find ? text.indexOf(find) : -1
  let end = start < 0 ? -1 : start + (find?.length ?? 0)
  let pieces: (Part & { found: boolean })[] = []
  let at = 0
  for (let part of parts) {
    let cuts = [0, part.text.length]
    for (let edge of [start - at, end - at])
      if (edge > 0 && edge < part.text.length) cuts.push(edge)
    cuts.sort((p, q) => p - q)
    for (let c = 0; c < cuts.length - 1; c++) {
      let from = at + cuts[c]
      pieces.push({
        kind: part.kind,
        text: part.text.slice(cuts[c], cuts[c + 1]),
        found: start >= 0 && from >= start && from < end,
      })
    }
    at += part.text.length
  }
  return (
    <>
      {pieces.map((piece, k) => {
        let blank = !piece.text.trim()
        return (
          <span
            key={k}
            className={clsx(
              piece.found && 'bg-turquoise/20 dark:bg-aqua/25',
              !blank &&
                piece.kind === 'gone' &&
                'line-through decoration-amber-600 decoration-2 dark:decoration-amber-300',
              !blank &&
                piece.kind === 'new' &&
                'rounded-xs bg-amber-500/15 dark:bg-amber-300/20',
            )}
          >
            {piece.text}
          </span>
        )
      })}
    </>
  )
}

const ui = {
  en: { find: 'Find', remove: 'Delete', replace: 'Replace' },
  fr: { find: 'Chercher', remove: 'Supprimer', replace: 'Remplacer' },
}

function Instruction({
  locale,
  where,
  find,
  put,
}: {
  locale: Locale
  where: string
  find: string
  put?: string
}) {
  return (
    <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800/50">
      <p className={clsx('text-xs', tone.faint)}>{where}</p>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
        <dt className={tone.faint}>
          {put ? ui[locale].find : ui[locale].remove}
        </dt>
        <dd lang="fr" className={clsx('font-medium', tone.ink)}>
          <span className="bg-turquoise/20 dark:bg-aqua/25">{find}</span>
        </dd>
        {put && (
          <>
            <dt className={tone.faint}>{ui[locale].replace}</dt>
            <dd lang="fr" className={tone.soft}>
              {put}
            </dd>
          </>
        )}
      </dl>
    </div>
  )
}

function Status({ found, children }: { found: boolean; children: string }) {
  return (
    <p
      className={clsx('flex items-start gap-2 text-sm font-semibold', tone.ink)}
    >
      <span
        className={clsx(
          'mt-1.5 size-2 flex-none rounded-full',
          found ? tone.solid : tone.holeSolid,
        )}
      />
      {children}
    </p>
  )
}

const overTimeEn = [
  {
    name: 'Income support',
    where: 'For Guyane, article R. 522-1, since April 2019',
    target: 'National text, article D. 262-95',
    find: 'le président du conseil général transmet',
    put: 'le président de l’assemblée de Guyane et le directeur de la caisse des allocations familiales…',
    before: {
      label: 'Until 20 October 2013',
      text: 'Avant la fin du premier trimestre de chaque année, le président du conseil général transmet au représentant de l’Etat…',
    },
    after: {
      label: 'Since 21 October 2013',
      text: 'Avant la fin du premier trimestre de chaque année, le président du conseil départemental transmet au représentant de l’Etat…',
    },
    status:
      'One word changed in 2013. The edit was written six years later, for the old word.',
  },
  {
    name: 'Asylum interviews',
    where: 'For Guyane, article R. 591-7',
    target: 'National text, article R. 531-11',
    find: 'dans les conditions prévues à l’article R. 531-17',
    put: 'par remise en mains propres de la convocation…',
    before: {
      label: 'Until 7 June 2026',
      text: '… convoque le demandeur d’asile à un entretien personnel en application de l’article L. 531-12, dans les conditions prévues à l’article R. 531-17.',
    },
    after: {
      label: 'Since 8 June 2026',
      text: '… convoque le demandeur d’asile à un entretien personnel conformément à l’article 13 du règlement (UE) 2024/1348 du 14 mai 2024, et selon les modalités prévues à la première phrase de l’article L. 531-12 et à l’article R. 531-17.',
    },
    status:
      'The rewrite of 8 June 2026 took the words away. The edit still looks for them.',
  },
]

// Only the words around the quotes change; the quotes are the law's own.
const overTimeFr = [
  {
    ...overTimeEn[0],
    name: 'RSA',
    where: 'Pour la Guyane, article R. 522-1, depuis avril 2019',
    target: 'Texte national, article D. 262-95',
    before: {
      ...overTimeEn[0].before,
      label: 'Jusqu’au 20 octobre 2013',
    },
    after: { ...overTimeEn[0].after, label: 'Depuis le 21 octobre 2013' },
    status:
      'Un mot a changé en 2013. La modification a été écrite six ans plus tard, pour l’ancien mot.',
  },
  {
    ...overTimeEn[1],
    name: 'Entretiens d’asile',
    where: 'Pour la Guyane, article R. 591-7',
    target: 'Texte national, article R. 531-11',
    before: { ...overTimeEn[1].before, label: 'Jusqu’au 7 juin 2026' },
    after: { ...overTimeEn[1].after, label: 'Depuis le 8 juin 2026' },
    status:
      'La réécriture du 8 juin 2026 a emporté les mots. La modification les cherche toujours.',
  },
]

const overTimeText = {
  en: {
    title: 'An edit that misses.',
    caption:
      'Under the instruction, the national article before and after it changed. Struck words left; shaded words came in.',
    example: 'Example',
    items: overTimeEn,
  },
  fr: {
    title: 'Une modification qui tombe à côté.',
    caption:
      'Sous l’instruction, l’article national avant et après son changement. Les mots barrés ont disparu ; les mots surlignés ont été ajoutés.',
    example: 'Exemple',
    items: overTimeFr,
  },
}

function OverTime({ locale }: { locale: Locale }) {
  let t = overTimeText[locale]
  let [index, setIndex] = useState(0)
  let item = t.items[index]
  let [before, after] = diff(item.before.text, item.after.text)
  let rows = [
    { mark: '−', label: item.before.label, parts: before, find: item.find },
    { mark: '+', label: item.after.label, parts: after, find: undefined },
  ]

  return (
    <Frame title={t.title} caption={t.caption}>
      <div
        className="mb-6 flex flex-wrap gap-2"
        role="group"
        aria-label={t.example}
      >
        {t.items.map((entry, i) => (
          <Chip
            key={entry.name}
            pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {entry.name}
          </Chip>
        ))}
      </div>

      <Instruction
        locale={locale}
        where={item.where}
        find={item.find}
        put={item.put}
      />

      <p className={clsx('mt-6 text-xs', tone.faint)}>{item.target}</p>
      <div className="mt-2 divide-y divide-zinc-100 border-y border-zinc-100 dark:divide-zinc-800 dark:border-zinc-800">
        {rows.map((row) => (
          <div
            key={row.mark}
            className="grid grid-cols-[1.25rem_1fr] gap-x-2 py-3"
          >
            <span
              className={clsx('font-mono text-base', tone.faint)}
              aria-hidden="true"
            >
              {row.mark}
            </span>
            <div>
              <p className={clsx('text-xs', tone.faint)}>{row.label}</p>
              <p
                lang="fr"
                className={clsx('mt-1 text-base leading-relaxed', tone.ink)}
              >
                <Line parts={row.parts} find={row.find} />
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <Status found={false}>{item.status}</Status>
      </div>
    </Frame>
  )
}

const prints =
  'ou lorsque ses empreintes relevées en application de l’article R. 521-7 sont inexploitables'

const territoriesEn = [
  {
    found: false,
    places: ['Saint-Pierre-et-Miquelon'],
    version: 'Takes the rewrite of 8 June 2026',
    text: 'Lorsque l’étranger n’a pas fourni l’ensemble des éléments mentionnés à l’article 27 du règlement (UE) 2024/1348 du 14 mai 2024, ou lorsque, sans qu’une altération volontaire ne soit manifeste, la qualité des empreintes digitales est insuffisante…',
    status: 'Not found. Nothing to delete.',
  },
  {
    found: true,
    places: [
      'Saint-Barthélemy',
      'Wallis-et-Futuna',
      'French Polynesia',
      'New Caledonia',
    ],
    version: 'Keep the version of December 2020',
    text: `Lorsque l’étranger n’a pas fourni l’ensemble des éléments mentionnés aux articles R. 521-5 ou R. 521-6, ${prints}, le préfet compétent enregistre la demande…`,
    status: 'Found. The edit applies.',
  },
]

const territoriesFr = [
  {
    ...territoriesEn[0],
    version: 'Reçoit la réécriture du 8 juin 2026',
    status: 'Introuvables. Rien à supprimer.',
  },
  {
    ...territoriesEn[1],
    places: [
      'Saint-Barthélemy',
      'Wallis-et-Futuna',
      'Polynésie française',
      'Nouvelle-Calédonie',
    ],
    version: 'Conservent la version de décembre 2020',
    status: 'Trouvés. La modification s’applique.',
  },
]

const byTerritoryText = {
  en: {
    title: 'One edit, five territories.',
    caption:
      'The same instruction appears in five articles, one per territory. Each is set against the version of article R. 521-9 that applies there.',
    where: 'Articles R. 591-14 to R. 596-3',
    territories: territoriesEn,
  },
  fr: {
    title: 'Une modification, cinq territoires.',
    caption:
      'La même instruction figure dans cinq articles, un par territoire. Chacun est placé face à la version de l’article R. 521-9 qui s’y applique.',
    where: 'Articles R. 591-14 à R. 596-3',
    territories: territoriesFr,
  },
}

function ByTerritory({ locale }: { locale: Locale }) {
  let t = byTerritoryText[locale]
  return (
    <Frame title={t.title} caption={t.caption}>
      <Instruction locale={locale} where={t.where} find={prints} />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {t.territories.map((column) => (
          <div
            key={column.version}
            className="flex flex-col rounded-lg border border-zinc-200 p-4 dark:border-zinc-700/60"
          >
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {column.places.map((place) => (
                <li
                  key={place}
                  className={clsx('text-sm font-semibold', tone.ink)}
                >
                  {place}
                </li>
              ))}
            </ul>
            <p className={clsx('mt-1 text-xs', tone.faint)}>{column.version}</p>
            <p
              lang="fr"
              className={clsx('mt-3 flex-1 text-sm leading-relaxed', tone.ink)}
            >
              <Line
                parts={[{ kind: 'same', text: column.text }]}
                find={prints}
              />
            </p>
            <div className="mt-4">
              <Status found={column.found}>{column.status}</Status>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  )
}

export default function MissedEdit({
  across = 'time',
  locale = 'en',
}: {
  across?: 'time' | 'territory'
  locale?: Locale
}) {
  return across === 'time' ? (
    <OverTime locale={locale} />
  ) : (
    <ByTerritory locale={locale} />
  )
}
