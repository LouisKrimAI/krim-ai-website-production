/**
 * /[region]/loan-products content — unlike Lending/Trust (a small compliance
 * delta), this page's region difference is real: the product taxonomy
 * itself. India reuses the canonical FAMILIES (its structure is already
 * India-flavored); USA, Southeast Asia and the Middle East get their own
 * family sets. Facts: docs/krim-content.md · "Solutions — by loan product"
 * §§ India, USA, Southeast Asia, Middle East.
 */

import { FAMILIES, MENA_FAMILIES, SEA_FAMILIES, US_FAMILIES } from '@/components/loan-products/families'
import type { LoanProductsContent } from '@/components/loan-products/LoanProductsBody'
import type { LiveRegion } from '@/lib/regions'

// Southeast Asia and the Middle East are markets KrimOS is designed to fit,
// with no rules encoded yet, so their compliance line says the rules are
// configured with the lender instead of already carried by the gate.
const DESIGNED_LINE = 'Your market\u2019s rules are configured with you before go-live.'

export const LOAN_PRODUCTS_REGION_CONTENT: Record<LiveRegion, LoanProductsContent> = {
  in: {
    families: FAMILIES,
    heroExample: 'a gold loan and a home loan',
    sectionHeading: 'From a gold chain to a thirty-year mortgage.',
    complianceHref: '/in/lending#compliance',
  },
  us: {
    families: US_FAMILIES,
    heroExample: 'a credit card and a mortgage',
    sectionHeading: 'From a checkout line to a thirty-year mortgage.',
    complianceHref: '/us/lending#compliance',
  },
  sea: {
    families: SEA_FAMILIES,
    heroExample: 'a motorcycle loan and a mortgage',
    // Thirty years holds as the common ceiling: HDB and Pag-IBIG 30, private
    // housing in Singapore and Malaysia 35.
    sectionHeading: 'From a pawn ticket to a thirty-year mortgage.',
    complianceLine: DESIGNED_LINE,
    complianceHref: '/sea/lending#compliance',
  },
  mena: {
    families: MENA_FAMILIES,
    heroExample: 'salary-transfer finance and home finance',
    // Twenty-five years is the UAE's legal maximum (KSA and Egypt go to 30),
    // so it holds in all three markets; thirty would be false for the UAE.
    sectionHeading: 'From payday to twenty-five years of home finance.',
    complianceLine: DESIGNED_LINE,
    complianceHref: '/mena/lending#compliance',
  },
}
