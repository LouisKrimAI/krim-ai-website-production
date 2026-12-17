/**
 * /lenders — the Lending column's third axis: what KIND of institution is
 * doing the lending. Sibling to /loan-products (what is lent) and /solutions
 * (who operates it, by role); reached from the header's Lending panel.
 *
 * NAMES ARE THE READER'S OWN NOUNS, in every market. The page used to lead
 * on "Specialty lenders" (a US capital-markets coinage) and "Banks and credit
 * unions" (an institution India does not have), which failed the five-second
 * self-recognition test in the market Krim is deepest in. Corrected
 * 2026-12-16; the licence terms sit in each definition where a regional fork
 * can qualify them. See components/lenders/archetypes.ts for the full note.
 *
 * A per-region fork (app/[region]/lenders/) follows the LoanProductsBody
 * `families` content-prop pattern and needs the path added to REGIONAL_PATHS
 * in lib/regions.ts. Note what NOT forking costs: the region switcher cannot
 * navigate off a path that is not in REGIONAL_PATHS, so on this route it sets
 * the cookie and stays put.
 *
 * Claim floor (hard, and the reason the page is shaped as it is): no
 * customer, no deployment, no per-institution metric. Every figure lives in
 * one band, under the modelled frame, two sections away from any archetype.
 * Full reasoning in components/lenders/archetypes.ts.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import LendersBody from '@/components/lenders/LendersBody'
import { ARCHETYPES } from '@/components/lenders/archetypes'

// No count, and no coverage implication. Naming the categories is a map of
// the market; "six kinds of lending operation" was an inventory of a taxonomy
// we invented. components/lenders/archetypes.ts bans that count in copy, and
// it belongs out of metadata and structured data too.
const DESC =
  'Banks, NBFCs, digital-first lenders, vehicle finance, mortgage and microfinance run one lifecycle under different pressure. KrimOS is one runtime under all.'

export const metadata: Metadata = {
  // 'Lenders' alone rendered as "Lenders — Krim · Safe Superintelligence" and
  // matched nothing anyone searches. This is the query an NBFC or a bank
  // actually types.
  title: 'AI for banks and non-bank lenders',
  description: DESC,
  alternates: { canonical: 'https://www.krim.ai/lenders' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'AI for banks and non-bank lenders — Krim',
    description: DESC,
    url: 'https://www.krim.ai/lenders',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Lending', item: 'https://www.krim.ai/lending' },
    { '@type': 'ListItem', position: 3, name: 'Lenders', item: 'https://www.krim.ai/lenders' },
  ],
}

/** The six archetypes as a crawlable list. Name + definition only — no
 *  figure is attached to an institution anywhere, including in structured
 *  data, where a re-attribution would be just as wrong and harder to spot. */
const itemListLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Kinds of lending operation KrimOS runs under',
  itemListElement: ARCHETYPES.map((a, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: a.name,
    description: `${a.definition} ${a.constraint}`,
    url: `https://www.krim.ai/lenders#${a.key}`,
  })),
}

// NOTE: the FAQPage JSON-LD that used to sit here was removed on 2026-12-12.
// It declared five Question/acceptedAnswer pairs that appear nowhere in LendersBody,
// which breaches Google's structured-data policy ("content must be visible to the
// user on the source page"). The penalty for FAQ markup abuse is a manual action
// against rich results for the WHOLE domain, which would also take down the
// legitimate FAQPage blocks on /epistemic-ai and /architecture. If this page ever
// grows a visible FAQ section, the markup can come back alongside it — see
// app/architecture/page.tsx for the pattern that does it correctly.

export default function LendersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <SiteHeader />
      <LendersBody />
      <SiteFooter />
    </>
  )
}
