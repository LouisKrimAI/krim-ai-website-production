/**
 * /trust — sovereignty, security & deployment (Global variant — see
 * lib/regions.ts). Body shared with the regional variants
 * (app/[region]/trust/page.tsx) via components/trust/TrustBody.tsx.
 * Facts: docs/krim-content.md (Trust & security) + docs/KRIM-BRIEF.md.
 */

import type { Metadata } from 'next'
import { regionAlternates } from '@/lib/regions'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import TrustBody from '@/components/trust/TrustBody'
import { JURISDICTIONS } from '@/lib/jurisdictions'

export const metadata: Metadata = {
  title: 'Trust',
  description:
    'Sovereign by construction: KrimOS runs inside your perimeter, with customer-held keys and a sealed audit trail. US, UK, India, Nigeria and Brazil rules encoded.',
  alternates: { canonical: 'https://www.krim.ai/trust', languages: regionAlternates('/trust') },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Trust — sovereignty, security & deployment',
    description:
      'KrimOS is sovereign by construction: the full stack runs inside your perimeter, on-prem by default, with end-to-end encryption, role-based access across 57 permission modules, quorum approval on privileged change, customer-held keys and an immutable, cryptographically sealed audit trail. US, UK, India, Nigeria and Brazil frameworks are encoded in the runtime and validated before every action.',
    url: 'https://www.krim.ai/trust',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Trust', item: 'https://www.krim.ai/trust' },
  ],
}

export default function TrustPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader />
      <TrustBody compliance={{ jurisdictions: JURISDICTIONS }} />
      <SiteFooter />
    </>
  )
}
