/**
 * /in, /us — regional homepages. Shares its entire body with the Global
 * homepage (app/page.tsx) via components/home/HomeBody.tsx — identical
 * content today (region-agnostic), differentiated by URL/metadata/hreflang;
 * region-specific hero framing is a follow-up once the mechanism is proven.
 * See lib/regions.ts for why there's no /sea or /mena variant yet.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import HomeBody from '@/components/home/HomeBody'
import { LIVE_REGIONS, REGION_LABELS, type LiveRegion } from '@/lib/regions'

const BASE = 'https://www.krim.ai'

export const dynamicParams = false
export function generateStaticParams() {
  return LIVE_REGIONS.map((region) => ({ region }))
}

export function generateMetadata({ params }: { params: { region: LiveRegion } }): Metadata {
  const label = REGION_LABELS[params.region]
  const description = `KrimOS is the operating system for lending in ${label}: a world model with AI co-workers that run the whole lifecycle, every action validated before it executes, inside your own walls.`
  return {
    title: `Krim for ${label}`,
    description,
    alternates: {
      canonical: `${BASE}/${params.region}`,
      languages: {
        'en-IN': `${BASE}/in`,
        'en-US': `${BASE}/us`,
        'x-default': BASE,
      },
    },
    openGraph: {
      images: ['/opengraph-image'],
      description,
      url: `${BASE}/${params.region}`,
      siteName: 'Krim',
      type: 'website',
    },
  }
}

const breadcrumbLd = (region: LiveRegion) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: `Krim for ${REGION_LABELS[region]}`, item: `${BASE}/${region}` }],
})

export default function RegionalHomePage({ params }: { params: { region: LiveRegion } }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(params.region)) }}
      />
      <SiteHeader scrollReveal />
      <HomeBody />
      <SiteFooter />
    </>
  )
}
