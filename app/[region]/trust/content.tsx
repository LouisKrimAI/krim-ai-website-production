/**
 * /[region]/trust content deltas — everything NOT here is shared, unchanged
 * JSX in components/trust/TrustBody.tsx. Same reordering approach as
 * app/[region]/lending/content.tsx, plus a data-residency-focused note (the
 * Trust page's own subject) rather than a general compliance note.
 *
 * Southeast Asia and the Middle East replace the section's "the law, encoded"
 * framing (true only of the encoded markets) with their own, and name the
 * region's strictest data-residency rules. Facts: docs/krim-content.md ·
 * "Southeast Asia — regulatory facts" and "MENA — regulatory facts".
 */

import { DESIGNED_AROUND, jurisdictionsLeadingWith } from '@/lib/jurisdictions'
import type { ComplianceContent } from '@/components/lending/LendingBody'
import type { LiveRegion } from '@/lib/regions'

const DESIGNED = {
  eyebrow: 'The law, by market',
  heading: 'Your regulator’s rules, configured with you.',
  designedLabel: 'Designed around',
}

export const TRUST_REGION_CONTENT: Record<LiveRegion, ComplianceContent> = {
  in: {
    jurisdictions: jurisdictionsLeadingWith('India'),
    note:
      'In India, that includes the DPDP Act 2023’s data-localisation expectations and the RBI Cyber Security Framework.',
  },
  us: {
    jurisdictions: jurisdictionsLeadingWith('USA'),
    note:
      'In the US, there is no federal data-residency mandate — deployment and data location are driven by your own state-level and institutional requirements.',
  },
  sea: {
    ...DESIGNED,
    jurisdictions: DESIGNED_AROUND.sea,
    intro: (
      <>
        KrimOS is designed around each Southeast Asian market&rsquo;s own law, and{' '}
        <span className="text-ink">we configure it to your regulator&rsquo;s rules with you</span>{' '}
        before go-live. Data residency matters most here: Vietnam&rsquo;s data-localisation rules,
        and Indonesia&rsquo;s requirement that banks keep their data centres in-country unless the
        regulator approves otherwise.
      </>
    ),
  },
  mena: {
    ...DESIGNED,
    jurisdictions: DESIGNED_AROUND.mena,
    intro: (
      <>
        KrimOS is designed around the law in the Gulf and Egypt, and{' '}
        <span className="text-ink">we configure it to your regulator&rsquo;s rules with you</span>{' '}
        before go-live. Data residency matters most here: UAE customer data stays in the country
        unless the central bank approves otherwise, and Saudi and Egyptian law restrict transfers
        abroad.
      </>
    ),
  },
}
