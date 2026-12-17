/**
 * /lending — the flagship domain page (Global variant — see lib/regions.ts).
 * Facts: docs/krim-content.md. Body shared with the regional variants
 * (app/[region]/lending/page.tsx) via components/lending/LendingBody.tsx —
 * only the compliance section's lead jurisdiction differs per region; this
 * page passes the canonical, unordered JURISDICTIONS list.
 *
 * DIRECTION (krim-content.md): Karta do operational decisioning TODAY; the credit
 * decision stays with the institution for now. The full lending stack — a safe AI
 * underwriter included — is the build direction, via the World Lending Model.
 */

import type { Metadata } from 'next'
import { regionAlternates } from '@/lib/regions'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import LendingBody from '@/components/lending/LendingBody'
import { JURISDICTIONS } from '@/lib/jurisdictions'

export const metadata: Metadata = {
  title: 'Lending',
  description:
    'KrimOS runs the whole loan lifecycle on one system that validates each action before it executes, with lending law encoded in the runtime.',
  alternates: { canonical: 'https://www.krim.ai/lending', languages: regionAlternates('/lending') },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Lending — Krim',
    description:
      'KrimOS runs the whole loan lifecycle on one system that validates each action before it executes, with lending law encoded in the runtime.',
    url: 'https://www.krim.ai/lending',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Lending', item: 'https://www.krim.ai/lending' },
  ],
}

export default function LendingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <SiteHeader />
      <LendingBody compliance={{ jurisdictions: JURISDICTIONS }} />
      <SiteFooter />
    </>
  )
}
