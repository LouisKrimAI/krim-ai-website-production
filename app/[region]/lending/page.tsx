/**
 * /in/lending, /us/lending — regional variants of the flagship Lending page.
 * Shares its entire body with the Global page (app/lending/page.tsx) via
 * components/lending/LendingBody.tsx; only the compliance section's lead
 * jurisdiction differs (app/[region]/lending/content.ts). See lib/regions.ts
 * for why there's no /sea or /mena variant yet.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import LendingBody from '@/components/lending/LendingBody'
import { LIVE_REGIONS, REGION_LABELS, type LiveRegion } from '@/lib/regions'
import { LENDING_REGION_CONTENT } from './content'

const BASE = 'https://www.krim.ai'

export const dynamicParams = false
export function generateStaticParams() {
  return LIVE_REGIONS.map((region) => ({ region }))
}

export function generateMetadata({ params }: { params: { region: LiveRegion } }): Metadata {
  const label = REGION_LABELS[params.region]
  const description = `KrimOS runs the whole loan lifecycle, tuned for ${label}: every action validated before it executes, learning the operation as it runs.`
  return {
    title: `Lending — ${label}`,
    description,
    alternates: {
      canonical: `${BASE}/${params.region}/lending`,
      languages: {
        'en-IN': `${BASE}/in/lending`,
        'en-US': `${BASE}/us/lending`,
        'x-default': `${BASE}/lending`,
      },
    },
    openGraph: {
      images: ['/opengraph-image'],
      title: `Lending — ${label} — Krim`,
      description,
      url: `${BASE}/${params.region}/lending`,
    },
  }
}

const breadcrumbLd = (region: LiveRegion) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/${region}` },
    { '@type': 'ListItem', position: 2, name: 'Lending', item: `${BASE}/${region}/lending` },
  ],
})

export default function RegionalLendingPage({ params }: { params: { region: LiveRegion } }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(params.region)) }}
      />
      <SiteHeader />
      <LendingBody compliance={LENDING_REGION_CONTENT[params.region]} />
      <SiteFooter />
    </>
  )
}
