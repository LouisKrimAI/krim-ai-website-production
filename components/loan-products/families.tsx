/**
 * The Global/India loan-product taxonomy — krim-content.md · "Solutions —
 * by loan product" § India, four families, prose per docs/copy/loan-products.md.
 * Reused as-is for /in/loan-products (the plan's call: India keeps this
 * structure unchanged) and as the Global default at /loan-products.
 *
 * US_FAMILIES (below) is the USA taxonomy — krim-content.md · "Solutions —
 * by loan product" § USA. Genuinely different products, not a relabelled
 * copy: no gold loans or Kisan Credit Card in the US market, no HELOC or
 * SBA-guaranteed structures in India's. "Likely impact" lines reuse ONLY
 * the currency-neutral metrics from krim-content.md's Proof — impact table
 * (percentages, ratios, day/hour counts) — never the ₹-denominated totals,
 * which are modelled on an Indian NBFC's book and aren't portable.
 */

import type { Family } from './LoanProductsBody'

export const FAMILIES: Family[] = [
  {
    key: 'speed',
    heading: 'Where speed is the product',
    lead: 'Unsecured and revolving credit lives or dies on two moments: how fast a good customer gets a yes, and how carefully a struggling one gets a plan. There is no asset to fall back on, so the whole product is judgement and speed.',
    products: [
      {
        name: 'Personal loan (unsecured)',
        signal: 'Bureau score, income, existing obligations',
        body: 'Nothing is pledged, so speed is the product — sanction can run straight through to disbursal in a single pass, and when repayment slips, hardship and restructuring carry the cure.',
      },
      {
        name: 'Consumer durable / BNPL',
        signal: 'Point-of-sale data, short repayment tenor',
        body: 'Small tickets, short tenors, enormous volume. Servicing and collections primitives fire far more often, over much shorter cycles, than any term book is built for.',
      },
      {
        name: 'Credit card',
        signal: 'Revolving-limit behaviour, utilisation, bureau',
        body: 'A limit is a decision the lender keeps making. Underwriting runs continuously against behaviour and utilisation, with billing-cycle disclosure rules applied every cycle.',
      },
      {
        name: 'Loan against securities / mutual funds / FD',
        signal: 'Real-time, mark-to-market collateral value',
        body: 'The collateral reprices by the minute. Margin calls and top-up requests fire on market movement, so there is no fixed EMI schedule to work from.',
      },
    ],
    impact: (
      <>
        Sanction to disbursal on unsecured personal lending moves from 3–6 days to{' '}
        <span className="text-mint">same day</span>. In collections, the 1–30 DPD roll rate
        moves from 32% to <span className="text-mint">26.5%</span> in the modelled case.
      </>
    ),
  },
  {
    key: 'secured',
    heading: 'Lending against something real',
    lead: 'The moment an asset is pledged, the work moves. Valuation, title and custody all have to clear before disbursal, and if the loan sours, recovery follows the asset rather than the conversation.',
    products: [
      {
        name: 'Gold loan',
        signal: 'Collateral purity and weight certification, LTV',
        body: 'Purity, weight and loan-to-value are certified before disbursal, and the custody chain is checked alongside them. Recovery runs an auction path that behaves nothing like unsecured hardship.',
      },
      {
        name: 'Two-wheeler loan',
        signal: 'Asset value, dealer and point-of-sale data',
        body: 'Volume arrives through the dealer counter, in bursts. Collections carry a repossession-linked route once a default hardens.',
      },
      {
        name: 'Car / commercial vehicle loan',
        signal: 'Asset valuation, usage class (personal or commercial)',
        body: 'Longer tenor, and the usage class changes the work. A commercial vehicle brings usage and route compliance checks a private car never triggers.',
      },
      {
        name: 'Home loan / mortgage',
        signal: 'Property title, valuation, long-tenor income stability',
        body: 'The longest underwriting cycle in lending, title and legal diligence included. Then a servicing relationship that runs for years, where early warning and re-engagement do most of the work.',
      },
      {
        name: 'Loan against property (LAP)',
        signal: 'Property valuation, existing encumbrance',
        body: 'Mortgage-grade title and encumbrance diligence on a shorter clock, with end-use checks because the money is usually going into a business.',
      },
    ],
    impact: (
      <>
        Right-party contact moves from 54% to <span className="text-mint">65%</span>, and the
        share of 1–90 DPD accounts receiving three or more compliant contacts moves from 58% to{' '}
        <span className="text-mint">95%</span>.
      </>
    ),
  },
  {
    key: 'business',
    heading: 'Credit that reads a balance sheet',
    lead: 'Business lending swaps the consumer bureau for filings, statements and cash-flow behaviour. Collections change character too: the conversation is commercial, and the rules that protect a consumer borrower do not apply the same way.',
    products: [
      {
        name: 'Business loan (incl. MSME)',
        signal: 'GST filings, bank statements, cash-flow signals, promoter and entity credit history',
        body: 'The file is judged on how the business actually trades. Collections follow B2B practice, so the consumer-hardship playbook is the wrong tool entirely.',
      },
      {
        name: 'Working capital / cash credit / overdraft',
        signal: 'Drawing power against receivables and stock, transaction turnover',
        body: 'Revolving credit has no repayment schedule to monitor. Drawing power is watched continuously instead, and it moves as the business does.',
      },
      {
        name: 'Supply-chain finance / invoice discounting',
        signal: 'Anchor-buyer creditworthiness, invoice and receivable verification',
        body: 'Creditworthiness sits with the anchor buyer and the invoice as much as with the borrower. Disbursal is triggered by a verified invoice or a milestone.',
      },
      {
        name: 'Equipment / machinery finance',
        signal: 'Asset type, resale value, end-use',
        body: 'Asset-backed in the way vehicle finance is, with valuation and depreciation schedules written for the specific class of machine.',
      },
    ],
    impact: (
      <>
        Document throughput per analyst rises <span className="text-mint">5–10×</span>, and KYC
        turnaround drops from 2–4 days to <span className="text-mint">under 30 minutes</span>.
      </>
    ),
  },
  {
    key: 'priority',
    heading: "Lending on a calendar you don't set",
    lead: 'A harvest, a semester, a hospital admission. These books repay on a rhythm the lender never chose, and they carry the heaviest conduct obligations in the market. Both of those have to be designed in from the start.',
    products: [
      {
        name: 'Education loan',
        signal: 'Course and institution, co-applicant income, future earning potential',
        body: 'Repayment begins after the course ends, so servicing is moratorium-aware from the first day. Co-applicant and guarantor checks happen up front.',
      },
      {
        name: 'Agricultural loan / Kisan Credit Card',
        signal: 'Land holding, crop cycle, seasonal cash flow',
        body: 'Repayment follows the crop cycle rather than a monthly EMI, and priority-sector reporting obligations attach to every account.',
      },
      {
        name: 'Microfinance / joint-liability-group loans',
        signal: 'Group-liability dynamics, field verification',
        body: 'Group liability and field verification drive the decision. Repayment runs weekly or fortnightly, and fair-practices handling is set to the most conservative posture in the catalogue, for reasons the sector remembers.',
      },
      {
        name: 'Short-term / express loan (STPL)',
        signal: 'Minimal-document, existing-customer or thin-file signals',
        body: 'The fastest path in the book, pushed to its limit. Minimal documents, the highest frequency and the smallest tickets in the catalogue.',
      },
      {
        name: 'Medical / emergency loan',
        signal: 'Speed-prioritised income and bureau check',
        body: 'The fast path with a verification step attached, so funds are confirmed against the provider before they are released.',
      },
    ],
    impact: (
      <>
        <span className="text-mint">Two in three</span> servicing contacts resolve with no human
        touch, and every action is <span className="text-mint">screened before it executes</span>{' '}
        rather than sampled after the fact.
      </>
    ),
  },
]

// krim-content.md · "Solutions — by loan product" § USA — four families,
// 18 products. See the file header above for the claim-floor rules this data
// was built under.
export const US_FAMILIES: Family[] = [
  {
    key: 'consumer',
    heading: 'Where speed is the product',
    lead: 'Unsecured and revolving credit lives or dies on two moments: how fast a good customer gets a yes, and how carefully a struggling one gets a plan. There is no asset to fall back on, so the whole product is judgment and speed.',
    products: [
      {
        name: 'Personal loan (unsecured)',
        signal: 'FICO/VantageScore, debt-to-income ratio, income verification',
        body: 'Nothing is pledged, so funding often clears by the next business day. When repayment slips, hardship and forbearance carry the cure, and every decline carries its own adverse-action notice.',
      },
      {
        name: 'Credit card',
        signal: 'Revolving utilization, payment behavior, bureau score',
        body: 'A limit is a decision the lender keeps making. Underwriting runs continuously against utilization and behavior, with statement timing and rate-change rules locked to the billing cycle.',
      },
      {
        name: 'BNPL / point-of-sale financing',
        signal: 'Thin-file or alternative data, point-of-sale purchase amount',
        body: "Small tickets, short windows, high volume. Disputes route back to the underlying purchase, and the compliance regime here is still settling — lighter today than a credit card's.",
      },
      {
        name: 'Securities-based line of credit',
        signal: 'Real-time, mark-to-market portfolio value',
        body: "The collateral reprices by the minute. Margin calls fire on market movement, so there's no fixed schedule to work from.",
      },
    ],
    impact: (
      <>
        Sanction to disbursal on unsecured personal lending moves from 3–6 days to{' '}
        <span className="text-mint">same day</span>. In collections, the 1–30 DPD roll rate
        moves from 32% to <span className="text-mint">26.5%</span>.
      </>
    ),
  },
  {
    key: 'secured',
    heading: 'Lending against something real',
    lead: 'The moment an asset is pledged, the work moves. Valuation and title have to clear before disbursal, and if the loan sours, recovery follows the asset rather than the conversation.',
    products: [
      {
        name: 'Auto loan',
        signal: 'Vehicle value (collateral), FICO/DTI, loan-to-value',
        body: 'Recovery runs through state-law repossession rather than a hardship-first cure, and covered servicemembers carry extra protection the file has to check for.',
      },
      {
        name: 'HELOC / home equity loan',
        signal: 'Combined loan-to-value, property appraisal, income',
        body: "A real carve-out from mortgage servicing: the open-end HELOC form skips the closed-end escrow and servicing-transfer rules a mortgage carries, though both report the same lending data.",
      },
      {
        name: 'Mortgage (purchase/refinance)',
        signal: 'Appraisal, loan-to-value, debt-to-income, income stability',
        body: 'The longest underwriting cycle in the book, appraisal and title included, then a servicing relationship measured in years, with a loss-mitigation path required before any foreclosure.',
      },
      {
        name: 'Commercial real estate loan',
        signal: 'Property income (DSCR), appraisal, guarantor credit',
        body: "Servicing tracks the property's own numbers, rent roll and debt-service coverage, not the owner-occupied rules a consumer mortgage runs on.",
      },
    ],
    impact: (
      <>
        Right-party contact moves from 54% to <span className="text-mint">65%</span>, and the
        share of 1–90 DPD accounts receiving three or more compliant contacts moves from 58% to{' '}
        <span className="text-mint">95%</span>.
      </>
    ),
  },
  {
    key: 'business',
    heading: 'Credit that reads a balance sheet',
    lead: "Business lending swaps the consumer bureau for filings, statements and cash-flow behavior. Some of it carries a federal guarantee, some doesn't, and collections change character too: the conversation is commercial, not consumer.",
    products: [
      {
        name: 'SBA 7(a) loan',
        signal: 'Cash flow, time-in-business, owner credit and guarantee',
        body: 'A government guarantee layers eligibility and use-of-proceeds rules on top of ordinary underwriting; smaller files move faster on a simplified track.',
      },
      {
        name: 'SBA 504 loan',
        signal: 'Fixed-asset value, debt-service capacity, job-creation criteria',
        body: "A three-party structure, a lender's first lien beside a guaranteed debenture, closes and services differently from anything else in this family.",
      },
      {
        name: 'Business term loan (conventional)',
        signal: 'Business and personal credit, cash flow, collateral',
        body: 'No guaranty compliance layer to carry, so cash-flow and covenant monitoring set the servicing rhythm instead.',
      },
      {
        name: 'Business line of credit',
        signal: 'Borrowing base or cash-flow-based revolving limit',
        body: 'Revolving, not term — the borrowing base is watched continuously, and it moves as the business does.',
      },
      {
        name: 'Equipment finance / leasing',
        signal: 'Asset type, resale value, end-use',
        body: 'Asset-backed like a vehicle loan, with equipment-specific depreciation, and leases add an end-of-term buyout decision a loan never has.',
      },
      {
        name: 'Invoice factoring',
        signal: "The end customer's creditworthiness, invoice verification",
        body: "The advance triggers off a verified invoice, and collections often run against the borrower's own customer, a different collections relationship than a standard business loan.",
      },
    ],
    impact: (
      <>
        Document throughput per analyst rises <span className="text-mint">5–10×</span>, and KYC
        turnaround drops from 2–4 days to <span className="text-mint">under 30 minutes</span>.
      </>
    ),
  },
  {
    key: 'education',
    heading: 'Lending on a calendar you don’t set',
    lead: 'A semester, a harvest, a mission mandate. These books repay on a rhythm the lender never chose, and several carry federal rules no other product on this page has to meet.',
    products: [
      {
        name: 'Federal student loan',
        signal: 'FAFSA-determined eligibility, school certification',
        body: 'Federal rules run the whole lifecycle: income-driven repayment, deferment, a federal collections path, on a policy calendar that moves independently of the credit calendar.',
      },
      {
        name: 'Private student loan',
        signal: 'Bureau score, income, near-universal co-signer',
        body: 'No federal protections attach; it services like any other consumer instalment loan, with a co-signer-release path as the one distinct feature.',
      },
      {
        name: 'Agricultural loan',
        signal: 'Land value, crop or herd cycle, seasonal cash flow',
        body: 'Repayment follows the harvest, not the calendar month, and a federal guarantee often sits underneath the file.',
      },
      {
        name: 'Small-dollar / community-development loan',
        signal: 'Character and cash-flow underwriting for thin-file borrowers',
        body: 'Mission-driven servicing, often with counseling attached — SBA Microloan and CDFI programs carry this market’s version of directed, credit-access lending.',
      },
    ],
    impact: (
      <>
        <span className="text-mint">Two in three</span> servicing contacts resolve with no human
        touch, and every action is <span className="text-mint">screened before it executes</span>{' '}
        rather than sampled after the fact.
      </>
    ),
  },
]
