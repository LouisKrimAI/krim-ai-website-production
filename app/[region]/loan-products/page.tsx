/**
 * /in/loan-products, /us/loan-products — regional variants of the loan
 * catalogue. Shares its structure with the Global page
 * (app/loan-products/page.tsx) via components/loan-products/LoanProductsBody.tsx,
 * but — unlike Lending/Trust — the product taxonomy itself differs per
 * region (./content.ts): India keeps the canonical 18-product/4-family set;
 * USA gets its own (mortgage, auto, HELOC, credit card, SBA loans, federal
 * student loans, etc.), built from real US lending-industry facts in
 * docs/krim-content.md, never from India's internal source list.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import LoanProductsBody from '@/components/loan-products/LoanProductsBody'
import { LIVE_REGIONS, REGION_IN_PROSE, REGION_LABELS, regionAlternates, type LiveRegion } from '@/lib/regions'
import { LOAN_PRODUCTS_REGION_CONTENT } from './content'

const BASE = 'https://www.krim.ai'

export const dynamicParams = false
export function generateStaticParams() {
  return LIVE_REGIONS.map((region) => ({ region }))
}

export function generateMetadata({ params }: { params: { region: LiveRegion } }): Metadata {
  const label = REGION_LABELS[params.region]
  const description = `Loan products in ${REGION_IN_PROSE[params.region]}: KrimOS puts one engine under every loan you write. Each product keeps its own pricing, collections and write-off rules, and every action a co-worker takes clears the same validation gate before it runs.`
  return {
    title: `Loan Products — ${label}`,
    description,
    alternates: {
      canonical: `${BASE}/${params.region}/loan-products`,
      languages: regionAlternates('/loan-products'),
    },
    openGraph: {
      images: ['/opengraph-image'],
      title: `Loan Products — ${label} — Krim`,
      description,
      url: `${BASE}/${params.region}/loan-products`,
    },
  }
}

const breadcrumbLd = (region: LiveRegion) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/${region}` },
    { '@type': 'ListItem', position: 2, name: 'Lending', item: `${BASE}/${region}/lending` },
    { '@type': 'ListItem', position: 3, name: 'Loan Products', item: `${BASE}/${region}/loan-products` },
  ],
})

export default function RegionalLoanProductsPage({ params }: { params: { region: LiveRegion } }) {
  const content = LOAN_PRODUCTS_REGION_CONTENT[params.region]
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(params.region)) }}
      />
      <SiteHeader />
      <LoanProductsBody
        families={content.families}
        heroExample={content.heroExample}
        sectionHeading={content.sectionHeading}
        complianceLine={content.complianceLine}
        complianceHref={content.complianceHref}
      />
      <SiteFooter />
    </>
  )
}
