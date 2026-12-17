import type { MetadataRoute } from 'next'
import { POSTS } from './insights/_posts'
import { LIVE_REGIONS, REGIONAL_PATHS } from '@/lib/regions'

/**
 * Sitemap — every indexable route, generated at build. Referenced by the
 * `Sitemap:` line in public/robots.txt. Blog posts are appended from the
 * single source of truth (app/insights/_posts.ts) so new writing is never orphaned.
 * Region variants (LIVE_REGIONS × REGIONAL_PATHS, lib/regions.ts) are appended
 * separately below — same priority/frequency as their Global counterpart.
 */

const BASE = 'https://www.krim.ai'

type Change = MetadataRoute.Sitemap[number]['changeFrequency']

const ROUTES: { path: string; priority: number; changeFrequency: Change }[] = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/krimos', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/krimos/kendra', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/krimos/kriya', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/krimos/karta', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/krimos/kula', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/kira', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/lending', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/loan-products', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/solutions', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/lenders', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/epistemic-ai', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/research', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/research/world-lending-model', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/research/safe-agent-harness', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/architecture', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/trust', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/company', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/services', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/insights', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  // Static routes carry no lastModified: stamping build time on every entry
  // claimed sitewide freshness on each deploy, which erodes the signal.
  // Posts keep their real publication dates below.
  const staticEntries = ROUTES.map((r) => ({
    url: `${BASE}${r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
  // Drafts are noindex; listing them in the sitemap would contradict that.
  const postEntries = POSTS.filter((p) => !p.draft).map((p) => ({
    url: `${BASE}/insights/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'yearly' as Change,
    priority: 0.6,
  }))
  const regionEntries = LIVE_REGIONS.flatMap((region) =>
    REGIONAL_PATHS.map((path) => {
      const globalPath = path === '/' ? '' : path
      const match = ROUTES.find((r) => r.path === globalPath)
      return {
        url: `${BASE}/${region}${globalPath}`,
        changeFrequency: match?.changeFrequency ?? 'monthly',
        priority: match?.priority ?? 0.7,
      }
    })
  )
  return [...staticEntries, ...regionEntries, ...postEntries]
}
