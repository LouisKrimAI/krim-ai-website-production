/**
 * / — the homepage (Global variant — see lib/regions.ts). Body shared with
 * the regional variants (app/[region]/page.tsx) via
 * components/home-v2/HomeBodyV2.tsx.
 *
 * 2026-10-28: the restructured homepage was promoted from its /home-v2 draft
 * route to the live homepage, here and on all four regional variants, so the
 * five canonical alternates stay the same page. The previous body is parked at
 * /home-v1 (noindex, unlinked) until the decision is settled.
 *
 * Facts: docs/krim-content.md. Plan: docs/HOMEPAGE-RESTRUCTURE-2026-09.md.
 */

import type { Metadata } from 'next'
import { regionAlternates } from '@/lib/regions'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import HomeBodyV2 from '@/components/home-v2/HomeBodyV2'

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.krim.ai', languages: regionAlternates('') },
  openGraph: {
    images: ['/opengraph-image'],
    description:
      'KrimOS is the operating system for lending: AI co-workers that run the whole lifecycle, every action validated before it executes, inside your own walls.',
    url: 'https://www.krim.ai',
    siteName: 'Krim',
    type: 'website',
  },
}

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Krim',
  url: 'https://www.krim.ai',
  logo: 'https://www.krim.ai/brand-logo',
  // Formal descriptor per docs/POSITIONING.md §11; areaServed = the five
  // encoded markets (lib/jurisdictions.ts is the single source).
  description:
    'Krim builds KrimOS, the operating system for lending, where every action is validated before it executes.',
  legalName: 'Krim SSI Labs',
  // CIN = the Indian registrar's company identifier. schema.org has no CIN
  // property, so it rides as a typed PropertyValue (the documented pattern).
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'CIN',
    value: 'U62010BR2025PTC080620',
  },
  // Both registered offices. An array is schema-valid and lets a consumer
  // read each one separately.
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: '169 Madison Ave STE 15775',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10016',
      addressCountry: 'US',
    },
    {
      '@type': 'PostalAddress',
      streetAddress:
        'Aspire Coworks, No. 472/7, Balaji Arcade, 2nd & 3rd Floor, 20th L Cross Road, AVS Layout, Ejipura, Koramangala 4th Block',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      postalCode: '560095',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress:
        'Incubation 04, 2nd Floor, New Incubation Building (STPI), Patliputra Colony, Rajeev Nagar Road',
      addressLocality: 'Patna',
      addressRegion: 'Bihar',
      postalCode: '800013',
      addressCountry: 'IN',
    },
  ],
  areaServed: ['US', 'GB', 'IN', 'NG', 'BR'],
  email: 'sales@krim.ai',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-510-345-5686',
    email: 'sales@krim.ai',
    contactType: 'sales',
  },
  sameAs: ['https://www.linkedin.com/company/krim/', 'https://x.com/TheKrimAI'],
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <SiteHeader scrollReveal />
      <HomeBodyV2 />
      <SiteFooter />
    </>
  )
}
