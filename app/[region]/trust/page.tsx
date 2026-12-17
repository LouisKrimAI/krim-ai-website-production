/**
 * /in/trust, /us/trust, /sea/trust, /mena/trust — regional variants of the Trust page. Shares its
 * entire body with the Global page (app/trust/page.tsx) via
 * components/trust/TrustBody.tsx; only the compliance section's lead
 * jurisdiction and data-residency note differ (./content.ts).
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import TrustBody from '@/components/trust/TrustBody'
import { LIVE_REGIONS, REGION_LABELS, regionAlternates, type LiveRegion } from '@/lib/regions'
import { TRUST_REGION_CONTENT } from './content'

const BASE = 'https://www.krim.ai'

export const dynamicParams = false
export function generateStaticParams() {
  return LIVE_REGIONS.map((region) => ({ region }))
}

const DESCRIPTION: Record<LiveRegion, string> = {
  in: 'KrimOS is sovereign by construction, for India: on-prem by default, with customer-held keys, a sealed audit trail, and the rules of your market encoded and enforced before every action.',
  us: 'KrimOS is sovereign by construction, for the US: on-prem by default, with customer-held keys, a sealed audit trail, and the rules of your market encoded and enforced before every action.',
  sea: 'KrimOS is sovereign by construction: customer-held keys, a sealed audit trail, and a deployment designed around Southeast Asia\u2019s data-residency and lending rules, configured with you.',
  mena: 'KrimOS is sovereign by construction: customer-held keys, a sealed audit trail, and a deployment designed around the data-residency and lending rules of the Gulf and Egypt, configured with you.',
}

export function generateMetadata({ params }: { params: { region: LiveRegion } }): Metadata {
  const label = REGION_LABELS[params.region]
  const description = DESCRIPTION[params.region]
  return {
    title: `Trust — ${label}`,
    description,
    alternates: {
      canonical: `${BASE}/${params.region}/trust`,
      languages: regionAlternates('/trust'),
    },
    openGraph: {
      images: ['/opengraph-image'],
      title: `Trust — ${label} — Krim`,
      description,
      url: `${BASE}/${params.region}/trust`,
    },
  }
}

const breadcrumbLd = (region: LiveRegion) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/${region}` },
    { '@type': 'ListItem', position: 2, name: 'Trust', item: `${BASE}/${region}/trust` },
  ],
})

export default function RegionalTrustPage({ params }: { params: { region: LiveRegion } }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(params.region)) }}
      />
      <SiteHeader />
      <TrustBody compliance={TRUST_REGION_CONTENT[params.region]} />
      <SiteFooter />
    </>
  )
}
