/**
 * /loan-products — the lending catalogue (Global variant — see
 * lib/regions.ts). Reached from the header's Lending panel; sibling to
 * /solutions; complement to /lending (this page cross-links to its
 * compliance-by-jurisdiction section rather than duplicating it). Body
 * shared with the regional variants (app/[region]/loan-products/page.tsx)
 * via components/loan-products/LoanProductsBody.tsx — this page passes the
 * canonical family data (components/loan-products/families.tsx).
 *
 * Claim floor (hard): no customer, no deployment, no per-product metric.
 * Every number is quoted at the family level from krim-content.md's
 * Proof — impact table, carrying the modelled / own-baseline frame. Never
 * attach a figure to an individual product.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import LoanProductsBody from '@/components/loan-products/LoanProductsBody'
import { FAMILIES } from '@/components/loan-products/families'

export const metadata: Metadata = {
  title: 'Loan Products',
  description:
    'KrimOS runs one validated engine under every loan product — only the signal, rulebook, cadence and cure path change.',
  alternates: { canonical: 'https://www.krim.ai/loan-products' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Loan Products — Krim',
    description:
      'KrimOS runs one validated engine under every loan product — only the signal, rulebook, cadence and cure path change.',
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
        families={FAMILIES}
        heroExample="a gold loan and a thirty-year mortgage"
        sectionHeading="From a gold chain to a thirty-year mortgage."
      />
      <SiteFooter />
    </>
  )
}
