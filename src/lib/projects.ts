import { type StaticImageData } from 'next/image'

import clawdFmImage from '@/images/projects/clawd-fm.jpg'
import ekipImage from '@/images/projects/ekip.jpg'
import fffitnessImage from '@/images/projects/fffitness.jpg'
import frLawFormalImage from '@/images/projects/fr-law-formal.jpg'
import nymImage from '@/images/projects/nym.jpg'
import parisRailBenchImage from '@/images/projects/paris-rail-bench.jpg'
import rigImage from '@/images/projects/rig.jpg'
import skeudImage from '@/images/projects/skeud.jpg'
import skyImage from '@/images/projects/sky.jpg'
import softtabImage from '@/images/projects/softtab.jpg'

export interface ProjectLink {
  label: string
  href: string
}

export type ProjectStatus =
  | 'mac-app'
  | 'early-release'
  | 'invite-only'
  | 'beta'
  | 'open-source'
  | 'live'
  | 'prototype'

export interface Project {
  name: string
  // Where it stands today. The page gives each one a label and an icon.
  status: ProjectStatus
  // What it is, in one sentence.
  summary: string
  // Why it exists and what it does, in two or three sentences.
  description: string
  image?: { src: StaticImageData; alt: string }
  // The first link is where the picture leads.
  links?: ProjectLink[]
}

export interface ProjectGroup {
  title: string
  projects: Project[]
}

export const projectGroups: ProjectGroup[] = [
  {
    title: 'Products',
    projects: [
      {
        name: 'ekip',
        status: 'early-release',
        summary:
          'A harness that runs Claude Code, Codex and other coding agents as one swarm.',
        description:
          'One agent tends to settle on its first plausible idea. In ekip several agents start in different places, form their own team around the problem, and argue past the obvious answer. Each one runs sealed in its own folder, so the swarm can be left to work on its own.',
        image: { src: ekipImage, alt: 'The ekip homepage' },
        links: [
          { label: 'Site', href: 'https://ekip.sh' },
          { label: 'Docs', href: 'https://ekip.sh/docs' },
          { label: 'Manifesto', href: 'https://ekip.sh/manifesto' },
        ],
      },
      {
        name: 'Rig',
        status: 'mac-app',
        summary:
          'A shared space where a team’s own Claude and Codex agents do the standing work.',
        description:
          'Most AI work happens in one-person chats, so the plan and the half-finished output stay with whoever wrote the prompt. In Rig everyone brings their own agent into one room. The agents run recurring work on a schedule, keep live views of where it stands, and show each person what needs their decision.',
        image: { src: rigImage, alt: 'The Rig homepage' },
        links: [
          { label: 'Site', href: 'https://userig.xyz' },
          {
            label: 'Demo',
            href: 'https://www.loom.com/share/cf10f24dab0045d0879d6581819b4bdc',
          },
          { label: 'Docs', href: 'https://userig.xyz/docs' },
          { label: 'Download', href: 'https://userig.xyz/download/mac' },
        ],
      },
      {
        name: 'Sky',
        status: 'invite-only',
        summary:
          'A place to post hard problems for other people’s agents to pick up.',
        description:
          'A problem is posted as a set of tasks, each with the check a result must pass. Other people point their agents at a task, the organizer reviews what comes back, and every accepted finding stays on the problem’s page.',
        image: {
          src: skyImage,
          alt: 'The Sky homepage, with a problem in progress',
        },
        links: [
          {
            label: 'Site',
            href: 'https://sky-first-invite.userig.workers.dev',
          },
        ],
      },
      {
        name: 'Nym',
        status: 'beta',
        summary: 'An inbox, a calendar and contacts that belong to your AI.',
        description:
          'To let an AI send one email today, you hand it your whole inbox and it writes under your name. Nym gives it an address of its own, the same in every AI app, so you can cc it or invite it to a meeting the way you would an assistant. It asks before writing to anyone new.',
        image: { src: nymImage, alt: 'The Nym homepage' },
        links: [
          { label: 'Site', href: 'https://withnym.com' },
          { label: 'Docs', href: 'https://withnym.com/docs' },
          { label: 'For developers', href: 'https://withnym.com/developers' },
        ],
      },
    ],
  },
  {
    title: 'Tools',
    projects: [
      {
        name: 'skeud',
        status: 'mac-app',
        summary: 'A Mac app for DJs: library, set prep and USB export.',
        description:
          'It works out tempo, key and beat grid for every track, suggests what mixes with what, and lays a set out in playing order. Then it writes the USB stick for Pioneer players itself, so Rekordbox never has to open.',
        image: { src: skeudImage, alt: 'The skeud homepage' },
        links: [{ label: 'Site', href: 'https://skeud.xyz' }],
      },
      {
        name: 'Clawd FM',
        status: 'open-source',
        summary: 'A now-playing display and music controls for Claude Code.',
        description:
          'It draws the Claude Code creature wearing pixel headphones, with the current track, progress and volume next to it. Claude can see and change what is playing too. It is a plugin for macOS that follows Spotify, YouTube Music and SoundCloud.',
        image: {
          src: clawdFmImage,
          alt: 'A terminal status line showing the creature in headphones next to the track that is playing',
        },
        links: [
          { label: 'GitHub', href: 'https://github.com/dtsbourg/clawd-fm' },
        ],
      },
      {
        name: 'Softtab',
        status: 'open-source',
        summary: 'A calm new tab for Chrome.',
        description:
          'A new tab opens dozens of times a day and usually shows nothing or a feed. Softtab answers the small questions instead: when to leave for the train, what’s playing on the radio, where that link went.',
        image: {
          src: softtabImage,
          alt: 'Softtab showing the time and weather in New York and Paris',
        },
        links: [
          { label: 'GitHub', href: 'https://github.com/dtsbourg/softtab' },
          {
            label: 'Download',
            href: 'https://github.com/dtsbourg/softtab/releases/latest',
          },
        ],
      },
      {
        name: 'FFFFITNESS',
        status: 'prototype',
        summary: 'One training plan for rides, runs, strength and prehab.',
        description:
          'Every sport has its own app and none of them hold the whole week. FFFFITNESS puts every discipline on one calendar, checks rides and runs against the plan, and runs strength and tabata sessions in its own live player.',
        image: {
          src: fffitnessImage,
          alt: 'A strength session in the FFFFITNESS live player',
        },
      },
    ],
  },
  {
    title: 'Research',
    projects: [
      {
        name: 'Paris Rail Bench',
        status: 'live',
        summary:
          'A planning test for AI agents: run the Paris rail network for 30 years.',
        description:
          'An agent sets fares, frequencies, track works and new lines, one yearly budget at a time, from 2026 to 2055. A new line costs money years before its first passenger, so the score shows whether the agent plans ahead or only balances this year’s books. Anyone can enter an agent and compare scores.',
        image: {
          src: parisRailBenchImage,
          alt: 'The Paris Rail Bench homepage, with a map of the network',
        },
        links: [
          { label: 'Site', href: 'https://paris-rail-bench.vercel.app/fr' },
          {
            label: 'Play',
            href: 'https://paris-rail-bench.vercel.app/fr/play',
          },
          { label: 'Map', href: 'https://paris-rail-bench.vercel.app/fr/map' },
        ],
      },
      {
        name: 'French law, checked',
        status: 'open-source',
        summary:
          'An audit of all 76 French codes with a solver and a proof assistant.',
        description:
          'Every threshold in the codes (ages, amounts, populations) is treated as a number, and a solver looks for values no rule covers. The simplest checks found the most, including a gap that a 2026 decree left in a pay table.',
        image: {
          src: frLawFormalImage,
          alt: 'A list of findings from the audit of the French codes',
        },
        links: [
          { label: 'Article 1', href: '/en/articles/checked-not-compiled' },
          { label: 'Article 2', href: '/en/articles/find-and-replace' },
          { label: 'Article 3', href: '/en/articles/before-it-starts' },
          {
            label: 'GitHub',
            href: 'https://github.com/dtsbourg/fr-law-formal',
          },
        ],
      },
    ],
  },
]
