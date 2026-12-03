import { ogCard } from '@/lib/og-card'

export const dynamic = 'force-static'

export function GET() {
  return ogCard({ title: 'Crafting artificially intelligent minds.' })
}
