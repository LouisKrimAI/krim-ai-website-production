/**
 * /[region]/trust content deltas — everything NOT here is shared, unchanged
 * JSX in components/trust/TrustBody.tsx. Same reordering approach as
 * app/[region]/lending/content.ts, plus a data-residency-focused note (the
 * Trust page's own subject) rather than a general compliance note.
 */

import { jurisdictionsLeadingWith } from '@/lib/jurisdictions'
import type { ComplianceContent } from '@/components/lending/LendingBody'

export const TRUST_REGION_CONTENT: Record<'in' | 'us', ComplianceContent> = {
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
}
