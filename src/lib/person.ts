import { siteUrl } from '@/lib/site'

// One description of the author, shared by every page through the same @id so
// that search engines read them all as one person.
export const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/about#person`,
  name: 'Dylan Bourgeois',
  url: `${siteUrl}/about`,
  image: `${siteUrl}/portrait.jpg`,
  jobTitle: 'AI Researcher & Engineer, Founder',
  sameAs: [
    'https://github.com/dtsbourg',
    'https://x.com/dtsbourg',
    'https://www.linkedin.com/in/dylan-bourgeois-319ab294/',
    'https://bsky.app/profile/dtsbourg.bsky.social',
    'https://www.alphaxiv.org/@dylan-bourgeois',
    'https://orcid.org/0000-0002-0815-5459',
  ],
}
