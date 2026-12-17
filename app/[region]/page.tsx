/**
 * /in, /us, /sea, /mena — regional homepages. Shares its entire body with
 * the Global homepage (app/page.tsx) via components/home-v2/HomeBodyV2.tsx —
 * identical content (region-agnostic), differentiated by URL/metadata/hreflang.
 *
 * The body moves in lockstep with / on purpose: these four are hreflang
 * alternates of the Global homepage, so a different body here would make the
 * alternates point at a page that is not the same page.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import HomeBodyV2 from '@/components/home-v2/HomeBodyV2'
import { LIVE_REGIONS, regionAlternates, type LiveRegion } from '@/lib/regions'

const BASE = 'https://www.krim.ai'

export const dynamicParams = false
export function generateStaticParams() {
  return LIVE_REGIONS.map((region) => ({ region }))
}

// India and the US are encoded markets. Southeast Asia and the Middle East are
// markets KrimOS is designed to fit, so their descriptions say that and claim
// no presence (krim-content.md · SEA / MENA claim-floor notes).
const DESCRIPTION: Record<LiveRegion, string> = {
  in: 'KrimOS is the operating system for lending in India: a world model with AI co-workers that run the whole lifecycle, every action validated before it executes, inside your own walls.',
  us: 'KrimOS is the operating system for lending in the US: a world model with AI co-workers that run the whole lifecycle, every action validated before it executes, inside your own walls.',
  sea: 'KrimOS is the operating system for lending, designed for lenders across Southeast Asia: AI co-workers that run the whole loan lifecycle, with every action they take checked against your rules before it runs.',
  mena: 'KrimOS is the operating system for lending, designed for lenders in the Gulf and Egypt: AI co-workers that run the whole loan lifecycle, with every action they take checked against your rules before it runs.',
}

// No leading "Krim for": the sitewide template appends "— Krim", so that
// rendered as "Krim for India — Krim". These say what the page is instead,
// which also puts the category in front of the brand in search results.
const TITLE: Record<LiveRegion, string> = {
  in: 'AI for lending in India',
  us: 'AI for lending in the United States',
  sea: 'AI for lending in Southeast Asia',
  mena: 'AI for lending in the Middle East',
}

export function generateMetadata({ params }: { params: { region: LiveRegion } }): Metadata {
  const description = DESCRIPTION[params.region]
  return {
    title: TITLE[params.region],
    description,
    alternates: {
      canonical: `${BASE}/${params.region}`,
      languages: regionAlternates(''),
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
  itemListElement: [{ '@type': 'ListItem', position: 1, name: TITLE[region], item: `${BASE}/${region}` }],
})

export default function RegionalHomePage({ params }: { params: { region: LiveRegion } }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(params.region)) }}
      />
      <SiteHeader scrollReveal />
      <HomeBodyV2 />
      <SiteFooter />
    </>
  )
}
