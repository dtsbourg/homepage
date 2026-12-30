import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { Prose } from '@/components/Prose'
import {
  GitHubIcon,
  BookIcon,
  LinkedInIcon,
  XIcon,
  BlueSkyIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'
import { JsonLd } from '@/components/JsonLd'
import { person } from '@/lib/person'
import { alternates } from '@/lib/site'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-lavender dark:text-zinc-200 dark:hover:text-lavender"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-lavender" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'Dylan Bourgeois is an AI engineer and founder in New York: co-author of GNNExplainer, co-founder of Claryo, founding engineer at Robust.AI.',
  alternates: alternates('/about'),
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          mainEntity: person,
        }}
      />
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt="Dylan Bourgeois - Crafting Artificially Intelligent Minds"
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I&apos;m Dylan Bourgeois. I craft artificially intelligent minds.
          </h1>
          <Prose className="mt-6">
            <p>
              We live in a world full of promises around AI and robotics. Each
              advancement promises to make us more dependent on intelligent
              agents. For these systems to become true companions though, they
              need to understand and interact with the world predictably,
              reliably, and safely. Whether we achieve this in the near term
              will determine whether AI stays on the sidelines or truly
              transforms our lives for the better.
            </p>
            <p>
              I made it my career to build the intelligence that enables this
              understanding.
            </p>
            <p>
              In 2016/17, I pioneered novel unsupervised methods to measure bias
              in news coverage, mapping the media landscape and quantifying the
              impact of acquisitions on news narratives. Then at CERN, I
              leveraged early generative AI techniques, including attention
              models, to efficiently filter through vast amounts of collision
              data in search of new physics.
            </p>
            <p>
              In 2018/19, I focused on developing novel methods for source code
              understanding at Stanford. These were foundational for the latest
              advancements in code generation with LLMs. Model interpretability
              and explainability were at the core of this work, both from a
              technical perspective (proposing novel methods for graph neural
              networks at NeurIPS 2019) and from a societal perspective (working
              with the legal community to draft standards and requirements,
              resulting in published work at the Privacy Law Scholars Conference
              in 2022 and currently serving in the pool of experts for the
              European Data Protection Bureau).
            </p>
            <p>
              Robotics stems as the natural extension of these abstractions,
              requiring extremely vertical system-level thinking. I was employee
              #3 at Robust.AI where I architected various critical systems, from
              robot execution models to knowledge frameworks for common sense
              reasoning. There, I realized that robotics could not scale to its
              full potential, yet. This led me to co-found{' '}
              <Link href="https://claryo.co" target="_blank">
                Claryo
              </Link>{' '}
              to push novel and intelligent representations of the world.
            </p>
            <p>
              As interim CTO of{' '}
              <Link href="https://ogment.ai" target="_blank">
                Ogment.ai
              </Link>
              , I built infrastructure enabling businesses to prepare for the
              emerging wave of AI agents interacting with their systems. This
              work highlighted a critical gap: the tools became far more
              capable, but the organizations using them did not change shape.
              Processes, KPIs, reporting structures, and workflows were all
              built for a world where output is scarce and where humans do all
              of it. Both assumptions break once the marginal cost of output
              trends toward zero and agents become collaborators rather than
              tools. I&apos;m now focused on that shift, on how people and
              agents work together and how agents increasingly work with each
              other, and on building the tools that make that collaboration
              legible and adaptable for the teams living inside it.
            </p>
          </Prose>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="https://github.com/dtsbourg" icon={GitHubIcon}>
              Find me on GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/dylan-bourgeois-319ab294/"
              icon={LinkedInIcon}
              className="mt-4"
            >
              Find me on LinkedIn
            </SocialLink>
            <SocialLink
              href="https://x.com/dtsbourg"
              icon={XIcon}
              className="mt-4"
            >
              Find me on X
            </SocialLink>
            <SocialLink
              href="https://bsky.app/profile/dtsbourg.bsky.social"
              icon={BlueSkyIcon}
              className="mt-4"
            >
              Find me on Bluesky
            </SocialLink>
            <SocialLink
              href="https://www.goodreads.com/user/show/37301423-dylan-bourgeois"
              icon={BookIcon}
              className="mt-4"
            >
              Find me on Goodreads
            </SocialLink>
            <SocialLink
              href="mailto:contact@dtsbourg.me"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              contact [at] dtsbourg [dot] me
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
