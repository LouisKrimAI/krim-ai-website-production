/**
 * /loan-products — the lending catalogue (Global variant — see
 * lib/regions.ts). Reached from the header's Lending panel; sibling to
 * /solutions; complement to /lending (this page cross-links to its
 * compliance-by-jurisdiction section rather than duplicating it). Body
 * shared with the regional variants (app/[region]/loan-products/page.tsx)
 * via components/loan-products/LoanProductsBody.tsx — this page passes the
 * canonical family data (components/loan-products/families.ts).
 *
 * Claim floor (hard): no customer, no deployment, no per-product metric.
 * Every number is quoted at the family level from krim-content.md's
 * Proof — impact table, carrying the modelled / own-baseline frame. Never
 * attach a figure to an individual product.
 */

import type { Metadata } from 'next'
import { regionAlternates } from '@/lib/regions'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import LoanProductsBody from '@/components/loan-products/LoanProductsBody'
import { GLOBAL_FAMILIES } from '@/components/loan-products/families'

export const metadata: Metadata = {
  title: 'Loan Products',
  description:
    'KrimOS puts one engine under every loan you write. Each product keeps its own pricing and collections rules, and every action clears the same gate.',
  alternates: { canonical: 'https://www.krim.ai/loan-products', languages: regionAlternates('/loan-products') },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Loan Products — Krim',
    description:
      'KrimOS puts one engine under every loan you write. Each product keeps its own pricing and collections rules, and every action clears the same gate.',
    url: 'https://www.krim.ai/loan-products',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Lending', item: 'https://www.krim.ai/lending' },
    { '@type': 'ListItem', position: 3, name: 'Loan Products', item: 'https://www.krim.ai/loan-products' },
  ],
}

export default function LoanProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader />
      <LoanProductsBody
        families={GLOBAL_FAMILIES}
        heroExample="a credit card and a home loan"
        sectionHeading="From a credit card to a thirty-year mortgage."
      />
      <SiteFooter />
    </>
  )
}
