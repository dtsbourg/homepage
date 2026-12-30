import clsx from 'clsx'
import { type Locale } from '@/lib/site'
import { Frame, tone } from './shared'

// Bommarito's five levels, with what this series found at each.
const levelsEn = [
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

const levelsFr = [
  {
    level: 0,
    name: 'La source',
    question: 'Est-ce bien le texte signé ?',
    method: 'Comparer avec le Journal officiel',
    found: 'Pas encore automatisé',
  },
  {
    level: 1,
    name: 'La structure',
    question:
      'Chaque modification trouve-t-elle ses mots, chaque renvoi son article ?',
    method: 'Un programme qui compare des mots',
    found: '61 modifications cassées, environ 1 900 renvois morts',
  },
  {
    level: 2,
    name: 'Les nombres',
    question: 'Chaque valeur a-t-elle exactement une règle ?',
    method: 'Un solveur',
    found: '22 trous, dans le premier article',
  },
  {
    level: 3,
    name: 'Les règles exécutables',
    question: 'Une propriété vaut-elle pour tout le monde ?',
    method: 'Des preuves en Lean',
    found: 'Deux règles prouvées ; une catégorie sans effet',
  },
  {
    level: 4,
    name: 'Le jugement',
    question: 'Que veut dire le texte dans ce cas précis ?',
    method: 'Les tribunaux',
    found: 'Hors de portée',
  },
]

const text = {
  en: {
    title: 'Five levels.',
    caption:
      'From Michael Bommarito’s essay, with what this series found at each.',
    levels: levelsEn,
  },
  fr: {
    title: 'Cinq niveaux.',
    caption:
      'D’après l’essai de Michael Bommarito, avec ce que cette série a trouvé à chacun.',
    levels: levelsFr,
  },
}

export default function Ladder({ locale = 'en' }: { locale?: Locale }) {
  let t = text[locale]
  return (
    <Frame title={t.title} caption={t.caption}>
      <ol className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {t.levels.map((row) => (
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
