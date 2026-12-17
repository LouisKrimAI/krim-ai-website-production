/**
 * The India, USA, Southeast Asia and Middle East loan-product taxonomies —
 * krim-content.md · "Solutions — by loan product" §§ India, USA, Southeast
 * Asia, Middle East. Genuinely different products, not a
 * relabelled copy: no gold loans or Kisan Credit Card in the US market, no
 * HELOC or SBA-guaranteed structures in India's.
 *
 * 2026-09-21: trimmed from 18 to 13 per region, cutting the niche and the
 * overlapping (India: loans against securities, supply-chain finance,
 * equipment finance, express loans and medical loans; USA: securities-based
 * lines, SBA 504, invoice factoring, equipment finance, community-development
 * loans). Each product is now one short line, not a card of detail.
 *
 * `primary` is one plain line, what is different about this loan, and may wrap
 * ONE short load-bearing phrase in `**...**`, rendered in bright ink.
 *
 * No numbers live here, and no figure is ever attached to a single loan (the
 * claim floor). Family-level impact ranges live on /lending#impact.
 */

export type Product = {
  name: string
  primary: string
}

export type Family = {
  key: string
  /** The family's name, set large on its panel. */
  short: string
  products: Product[]
}

export const FAMILIES: Family[] = [
  {
    key: 'consumer',
    short: 'Consumer & retail',
    products: [
      {
        name: 'Personal loan (unsecured)',
        primary: 'Nothing is pledged, so a good file can be **paid out the same day**.',
      },
      {
        name: 'Consumer durable / BNPL',
        primary: 'Small tickets and short terms, so servicing **runs far more often**.',
      },
      {
        name: 'Credit card',
        primary: 'A limit the lender **keeps rechecking** as the card is used.',
      },
    ],
  },
  {
    key: 'secured',
    short: 'Secured',
    products: [
      {
        name: 'Gold loan',
        primary: 'Disbursal waits for certified purity, and **recovery runs through auction**.',
      },
      {
        name: 'Two-wheeler loan',
        primary: 'Volume comes through the dealer, and a hardened default **takes the repossession route**.',
      },
      {
        name: 'Car / commercial vehicle loan',
        primary: 'Commercial use **adds usage and route checks** a private car never needs.',
      },
      {
        name: 'Home loan / mortgage',
        primary: '**The longest underwriting cycle** of any loan here, then years of servicing.',
      },
      {
        name: 'Loan against property (LAP)',
        primary: 'Mortgage-style title work on a shorter term, plus **an end-use check**.',
      },
    ],
  },
  {
    key: 'business',
    short: 'Business',
    products: [
      {
        name: 'Business loan (incl. MSME)',
        primary: 'Approval turns on **how the business actually trades**.',
      },
      {
        name: 'Working capital / cash credit / overdraft',
        primary: 'No fixed schedule, so **drawing power is watched continuously**.',
      },
    ],
  },
  {
    key: 'priority',
    short: 'Priority sector',
    products: [
      {
        name: 'Education loan',
        primary: 'Repayment starts after the course, so servicing **plans around the moratorium**.',
      },
      {
        name: 'Agricultural loan / Kisan Credit Card',
        primary: 'Repayment **follows the harvest**, with priority-sector reporting on every account.',
      },
      {
        name: 'Microfinance / joint‑liability‑group loans',
        primary: "Group members guarantee each other's loans, with **the most conservative handling** here.",
      },
    ],
  },
]

// krim-content.md · "Solutions — by loan product" § USA.
export const US_FAMILIES: Family[] = [
  {
    key: 'consumer',
    short: 'Consumer & retail',
    products: [
      {
        name: 'Personal loan (unsecured)',
        primary: 'Nothing is pledged, so this is **the fastest funding path** here.',
      },
      {
        name: 'Credit card',
        primary: 'A limit **rechecked against spending**, within federal statement and rate rules.',
      },
      {
        name: 'BNPL / point‑of‑sale financing',
        primary: 'High volume on short windows, under rules that are **still settling**.',
      },
    ],
  },
  {
    key: 'secured',
    short: 'Secured',
    products: [
      {
        name: 'Auto loan',
        primary: 'A default leads to **repossession under state law**, with extra protection for servicemembers.',
      },
      {
        name: 'HELOC / home equity loan',
        primary: 'The **equity left after the first mortgage** sets the limit.',
      },
      {
        name: 'Mortgage (purchase/refinance)',
        primary: '**The longest underwriting cycle** of any loan here, then years under escrow rules.',
      },
      {
        name: 'Commercial real estate loan',
        primary: "Servicing tracks **the property's own income** and the covenants built on it.",
      },
    ],
  },
  {
    key: 'business',
    short: 'Business',
    products: [
      {
        name: 'SBA 7(a) loan',
        primary: '**A government guarantee** adds eligibility and use-of-proceeds rules.',
      },
      {
        name: 'Business term loan (conventional)',
        primary: 'No guaranty layer, so **cash flow and covenants** set the rhythm.',
      },
      {
        name: 'Business line of credit',
        primary: 'No fixed schedule, so **the borrowing base is watched continuously**.',
      },
    ],
  },
  {
    key: 'education',
    short: 'Student & farm',
    products: [
      {
        name: 'Federal student loan servicing',
        primary: 'Serviced under federal rules for eligibility and repayment, and **those rules keep changing**.',
      },
      {
        name: 'Private student loan',
        primary: 'No federal student-aid protections, and often **a co-signer-release path**.',
      },
      {
        name: 'Agricultural loan',
        primary: 'Repayment **follows the harvest**, often under a federal guarantee.',
      },
    ],
  },
]

// krim-content.md · "Solutions — by loan product" § Southeast Asia. The
// products lenders across the region run at scale; country specifics live in
// the canon's fact table, never in a name. Conventional structures only
// (Islamic finance isn't built, so it isn't named).
export const SEA_FAMILIES: Family[] = [
  {
    key: 'consumer',
    short: 'Consumer & digital',
    products: [
      {
        name: 'Personal loan (unsecured)',
        primary: 'Approval rests on affordability, weighed against **every debt the borrower already carries**.',
      },
      {
        name: 'Credit card',
        primary: 'Income sets the ceiling, and **the limit is rechecked** as the card is used.',
      },
      {
        name: 'BNPL / pay later',
        primary: 'Small baskets at checkout, under new rules **arriving market by market**.',
      },
      {
        name: 'Online / P2P lending',
        primary: 'Platform lending, where regulators cap the cost and **police how collectors behave**.',
      },
    ],
  },
  {
    key: 'secured',
    short: 'Secured',
    products: [
      {
        name: 'Motorcycle loan',
        primary: 'Booked at the dealer, and repossession may **need consent or a court order**.',
      },
      {
        name: 'Car loan / hire purchase',
        primary: 'The financier owns the car until the last instalment, and **repossession starts with notice**.',
      },
      {
        name: 'Pawn / gold-backed loan',
        primary: 'Valued at the counter, with a redemption window before **auction or forfeiture**.',
      },
      {
        name: 'Home loan / mortgage',
        primary: 'Debt-service tests cap the size, then **servicing runs for decades**.',
      },
    ],
  },
  {
    key: 'business',
    short: 'Business',
    products: [
      {
        name: 'SME / business loan',
        primary: 'A **government-backed guarantee** often sits behind the loan, with its own claims process.',
      },
      {
        name: 'Working capital / invoice financing',
        primary: "Advances follow the invoices, so **the buyer's credit** matters as much as the borrower's.",
      },
    ],
  },
  {
    key: 'priority',
    short: 'Payroll, farm & microfinance',
    products: [
      {
        name: 'Salary-deduction loan',
        primary: 'Repaid **straight from payroll**, within limits on how much of each salary can go.',
      },
      {
        name: 'Agricultural / rural loan',
        primary: 'Schedules bend to the harvest, and some markets **set quotas for farm lending**.',
      },
      {
        name: 'Microfinance / group loan',
        primary: 'Members meet weekly and guarantee each other, so **handling is the most careful** here.',
      },
    ],
  },
]

// krim-content.md · "Solutions — by loan product" § Middle East (the Gulf and
// Egypt). "Finance" is the region's own idiom for these products. Conventional
// structures only: Islamic structures (murabaha, ijara, tawarruq) aren't built,
// so they aren't named. The fourth family keeps the 'priority' key for its hue.
export const MENA_FAMILIES: Family[] = [
  {
    key: 'consumer',
    short: 'Consumer & retail',
    products: [
      {
        name: 'Personal finance (salary transfer)',
        primary: 'Salary lands with the lender, so **the employer becomes part of the file**.',
      },
      {
        name: 'Personal finance (non-salary transfer)',
        primary: 'Without the salary on account, **approval leans harder on the credit record**.',
      },
      {
        name: 'Credit card',
        primary: "Every card counts against **the same debt-burden ceiling** as the borrower's loans.",
      },
      {
        name: 'BNPL / short-term credit',
        primary: 'Short windows at the point of sale, under **a licence of its own**.',
      },
    ],
  },
  {
    key: 'secured',
    short: 'Secured',
    products: [
      {
        name: 'Auto finance',
        primary: "Dealers bring the volume, and **the lender's claim sits on the registration**.",
      },
      {
        name: 'Home finance / mortgage',
        primary: 'Nationals and expatriates borrow under **different limits on the same home**.',
      },
      {
        name: 'State-supported home finance',
        primary: 'Public support shares the cost, so **eligibility rules come from outside the lender**.',
      },
      {
        name: 'Equipment & fleet leasing',
        primary: 'Title stays with the lessor, and each contract goes on **a central register**.',
      },
    ],
  },
  {
    key: 'business',
    short: 'Business',
    products: [
      {
        name: 'Guaranteed SME finance',
        primary: 'A state guarantee shares the risk and **brings its own eligibility rules**.',
      },
      {
        name: 'SME term finance',
        primary: 'Approval starts from **the trade licence and the bank statements**.',
      },
      {
        name: 'Working capital / overdraft',
        primary: 'Limits roll with the trading cycle, so **usage is tracked between reviews**.',
      },
    ],
  },
  {
    key: 'priority',
    short: 'Micro & nano',
    products: [
      {
        name: 'Microfinance',
        primary: 'Loan officers work in the field, where **visits shape approval and repayment**.',
      },
      {
        name: 'Nano-finance',
        primary: 'Tiny tickets on short terms, so **each step must cost almost nothing**.',
      },
    ],
  },
]

// Global (/loan-products) is read by visitors who are neither Indian nor US
// (geo-routing sends those to /in and /us), so it must not present India-only
// terms as universal. Same products and mechanics, market-neutral names.
const GLOBAL_OVERRIDES: Record<string, Partial<Product>> = {
  'Two-wheeler loan': { name: 'Motorcycle / two-wheeler loan' },
  'Loan against property (LAP)': { name: 'Loan against property' },
  'Business loan (incl. MSME)': { name: 'Small business loan' },
  'Working capital / cash credit / overdraft': { name: 'Working capital / overdraft' },
  'Agricultural loan / Kisan Credit Card': {
    name: 'Agricultural loan / seasonal crop credit',
    primary: 'Repayment **follows the harvest**, with reporting duties in many markets.',
  },
  'Microfinance / joint‑liability‑group loans': { name: 'Microfinance / group loans' },
}

export const GLOBAL_FAMILIES: Family[] = FAMILIES.map((f) => ({
  ...f,
  short: f.key === 'priority' ? 'Education, farm & microfinance' : f.short,
  products: f.products.map((p) => ({ ...p, ...GLOBAL_OVERRIDES[p.name] })),
}))
