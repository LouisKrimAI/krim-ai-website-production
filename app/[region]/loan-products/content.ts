/**
 * /[region]/loan-products content — unlike Lending/Trust (a small compliance
 * delta), this page's region difference is real: the product taxonomy
 * itself. India reuses the canonical FAMILIES (its structure is already
 * India-flavored); USA gets its own family set. Facts: docs/krim-content.md
 * · "Solutions — by loan product" §§ India, USA.
 */

import { FAMILIES, US_FAMILIES } from '@/components/loan-products/families'
import type { LoanProductsContent } from '@/components/loan-products/LoanProductsBody'

export const LOAN_PRODUCTS_REGION_CONTENT: Record<'in' | 'us', LoanProductsContent> = {
  in: {
    families: FAMILIES,
    heroExample: 'a gold loan and a thirty-year mortgage',
    sectionHeading: 'From a gold chain to a thirty-year mortgage.',
  },
  us: {
    families: US_FAMILIES,
    heroExample: 'a credit card and a thirty-year mortgage',
    sectionHeading: 'From a checkout line to a thirty-year mortgage.',
  },
}
