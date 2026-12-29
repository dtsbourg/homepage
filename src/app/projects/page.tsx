import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  ChevronRight,
  CodeXml,
  FlaskConical,
  Globe,
  Laptop,
  Lock,
  type LucideIcon,
  PencilRuler,
  Sprout,
} from 'lucide-react'

import { SimpleLayout } from '@/components/SimpleLayout'
import {
  type Project,
  type ProjectLink,
  type ProjectStatus,
  projectGroups,
} from '@/lib/projects'
import { alternates } from '@/lib/site'

const intro =
  'Things I build on the side: products, tools for my own use, and research. Each one says what it is and where it stands.'

export const metadata: Metadata = {
  title: 'Projects',
  description: intro,
  alternates: alternates('/projects'),
}

function isInternal(href: string) {
  return href.startsWith('/')
}

function ProjectLinkItem({ link }: { link: ProjectLink }) {
  let className =
    'group/link inline-flex items-center rounded-lg px-2 py-1 text-darkLavender transition hover:bg-zinc-100 focus-visible:bg-zinc-100 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-darkLavender/40 dark:text-lavender dark:hover:bg-zinc-800/70 dark:focus-visible:bg-zinc-800/70 dark:focus-visible:ring-lavender/40'

  if (isInternal(link.href)) {
    return (
      <Link href={link.href} className={className}>
        {link.label}
        <ChevronRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="ml-1 h-4 w-4 transition group-hover/link:translate-x-0.5"
        />
      </Link>
    )
  }

  return (
    <a href={link.href} target="_blank" rel="noreferrer" className={className}>
      {link.label}
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.75}
        className="ml-1 h-4 w-4 transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </a>
  )
}

const statuses: Record<ProjectStatus, { label: string; icon: LucideIcon }> = {
  'mac-app': { label: 'Available for Mac', icon: Laptop },
  'open-source': { label: 'Open source', icon: CodeXml },
  live: { label: 'Live', icon: Globe },
  'early-release': { label: 'Early release', icon: Sprout },
  'invite-only': { label: 'Invite only', icon: Lock },
  beta: { label: 'Beta', icon: FlaskConical },
  prototype: { label: 'Prototype', icon: PencilRuler },
}

function Status({ status }: { status: ProjectStatus }) {
  let { label, icon: Icon } = statuses[status]

  return (
    <p className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
      <Icon
        aria-hidden="true"
        strokeWidth={1.75}
        className="h-4 w-4 text-zinc-400 dark:text-zinc-500"
      />
      {label}
    </p>
  )
}

function ProjectPicture({ project }: { project: Project }) {
  if (!project.image) {
    return null
  }

  let frame =
    'block overflow-hidden rounded-xl bg-zinc-100 ring-1 ring-zinc-900/10 transition dark:bg-zinc-800 dark:ring-white/10'
  let picture = (
    <Image
      src={project.image.src}
      alt={project.image.alt}
      sizes="(min-width: 1024px) 20rem, (min-width: 640px) 36rem, 100vw"
      className="aspect-16/10 w-full object-cover object-top"
    />
  )
  let primary = project.links?.[0]

  if (!primary) {
    return <div className={frame}>{picture}</div>
  }

  let linked = `${frame} hover:ring-darkLavender/60 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-darkLavender/60 dark:hover:ring-lavender/60 dark:focus-visible:ring-lavender/60`

  return isInternal(primary.href) ? (
    <Link href={primary.href} className={linked}>
      {picture}
    </Link>
  ) : (
    <a href={primary.href} target="_blank" rel="noreferrer" className={linked}>
      {picture}
    </a>
  )
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-1 gap-x-10 gap-y-5 lg:grid-cols-5">
      <div className="lg:order-last lg:col-span-2 lg:pt-1.5">
        <ProjectPicture project={project} />
      </div>
      <div className="lg:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
            {project.name}
          </h3>
          <Status status={project.status} />
        </div>
        <p className="mt-2 text-base text-zinc-800 dark:text-zinc-200">
          {project.summary}
        </p>
        <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
          {project.description}
        </p>
        {project.links && (
          <ul className="mt-3 -ml-2 flex flex-wrap gap-x-1 gap-y-1 text-sm font-medium">
            {project.links.map((link) => (
              <li key={link.href}>
                <ProjectLinkItem link={link} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <SimpleLayout title="Projects." intro={intro}>
      <div className="space-y-16 sm:space-y-20">
        {projectGroups.map((group) => {
          let id = `projects-${group.title.toLowerCase()}`

          return (
            <section
              key={group.title}
              aria-labelledby={id}
              className="grid grid-cols-1 items-start gap-y-8 border-t border-zinc-100 pt-8 md:grid-cols-[9rem_1fr] dark:border-zinc-700/40"
            >
              <h2
                id={id}
                className="text-sm font-semibold text-zinc-800 md:sticky md:top-24 dark:text-zinc-100"
              >
                {group.title}
              </h2>
              <div className="space-y-14">
                {group.projects.map((project) => (
                  <ProjectEntry key={project.name} project={project} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </SimpleLayout>
  )
}
