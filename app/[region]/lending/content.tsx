/**
 * /[region]/lending content deltas — everything NOT here is shared, unchanged
 * JSX in components/lending/LendingBody.tsx. Facts: docs/krim-content.md ·
 * Trust & security (the named frameworks quoted below already exist there
 * and in lib/jurisdictions.ts — this file only decides which one leads).
 *
 * India and the US lead with their own encoded market. Southeast Asia and the
 * Middle East are markets KrimOS is designed to fit, with no rules encoded,
 * so they replace the section's "law, applied before each action" framing
 * with their own and show their countries in the neutral designed tone
 * (lib/jurisdictions.ts · DESIGNED_AROUND). Claim floor: krim-content.md's
 * SEA / MENA claim-floor notes — fit and readiness, never deployment.
 */

import { DESIGNED_AROUND, jurisdictionsLeadingWith } from '@/lib/jurisdictions'
import type { ComplianceContent } from '@/components/lending/LendingBody'
import type { LiveRegion } from '@/lib/regions'

const DESIGNED = {
  eyebrow: 'Compliance, by market',
  heading: 'Designed around the rules you lend under.',
  designedLabel: 'Designed around',
}

export const LENDING_REGION_CONTENT: Record<LiveRegion, ComplianceContent> = {
  in: {
    jurisdictions: jurisdictionsLeadingWith('India'),
    note:
      'Built first for the rules RBI already expects: the Digital Lending Guidelines, the Fair Practices Code, and the DPDP Act.',
  },
  us: {
    jurisdictions: jurisdictionsLeadingWith('USA'),
    note:
      'Built to hold up under CFPB and state-level scrutiny: FDCPA, Reg F, TCPA and ECOA/Reg B cleared before an action ever fires.',
  },
  sea: {
    ...DESIGNED,
    jurisdictions: DESIGNED_AROUND.sea,
    intro: (
      <>
        Southeast Asia has no single rulebook, so KrimOS is designed around each market&rsquo;s
        own, from Indonesia&rsquo;s online-lending rules to Thailand&rsquo;s Debt Collection Act.{' '}
        <span className="text-ink">We configure it to your regulator&rsquo;s rules with you</span>,
        and you set contact windows, daily limits and holiday calendars in your own timezone.
      </>
    ),
  },
  mena: {
    ...DESIGNED,
    jurisdictions: DESIGNED_AROUND.mena,
    intro: (
      <>
        Each market in the Gulf and Egypt answers to its own regulators, and the UAE alone has
        three. KrimOS is designed around them, and{' '}
        <span className="text-ink">we configure it to your regulator&rsquo;s rules with you</span>:
        the CBUAE, DFSA or FSRA in the UAE, SAMA in Saudi Arabia, the CBE or FRA in Egypt.
      </>
    ),
  },
}
