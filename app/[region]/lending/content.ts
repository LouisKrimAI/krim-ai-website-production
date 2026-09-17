/**
 * /[region]/lending content deltas — everything NOT here is shared, unchanged
 * JSX in components/lending/LendingBody.tsx. Facts: docs/krim-content.md ·
 * Trust & security (the named frameworks quoted below already exist there
 * and in lib/jurisdictions.ts — this file only decides which one leads).
 */

import { jurisdictionsLeadingWith } from '@/lib/jurisdictions'
import type { ComplianceContent } from '@/components/lending/LendingBody'

export const LENDING_REGION_CONTENT: Record<'in' | 'us', ComplianceContent> = {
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
}
