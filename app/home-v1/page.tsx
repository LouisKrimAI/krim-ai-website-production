/**
 * /home-v1 — the PREVIOUS homepage, parked here while the restructured one
 * (components/home-v2/HomeBodyV2.tsx) runs as the live homepage at / and at
 * every regional variant. Body: components/home/HomeBody.tsx, unchanged.
 *
 * Kept out of discovery exactly as the draft route was: noindex/nofollow,
 * absent from app/sitemap.ts, unlinked from the nav. Its only job is to let
 * the owner put the two side by side and change their mind cheaply.
 *
 * Delete this route and components/home/ once the decision is settled. Nothing
 * else imports HomeBody, so removing both is a clean cut.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import HomeBody from '@/components/home/HomeBody'

export const metadata: Metadata = {
  // The suffix exists only so two open tabs are tellable apart; the live
  // homepage keeps the owner-set title from app/layout.tsx.
  // absolute, so the sitewide "— Krim · Safe Superintelligence" template does
  // not stack a second brand clause onto a tab that is only a comparison aid
  title: { absolute: 'Krim - Regulated Autonomy · previous' },
  description:
    'KrimOS is the operating system for lending: AI co-workers that run the whole lifecycle, every action validated before it executes, inside your own walls.',
  robots: { index: false, follow: false, nocache: true },
  alternates: { canonical: 'https://www.krim.ai/' },
}

export default function HomeV1Page() {
  return (
    <>
      <SiteHeader scrollReveal />
      <HomeBody />
      <SiteFooter />
    </>
  )
}
