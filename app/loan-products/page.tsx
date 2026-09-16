/**
 * /loan-products — the lending catalogue. Reached from the header's Lending
 * panel; sibling to /solutions; complement to /lending (the flagship — this
 * page cross-links to its compliance-by-jurisdiction section rather than
 * duplicating it). Facts + spine: docs/copy/loan-products.md, sourced from
 * docs/krim-content.md § "Solutions — by loan product".
 *
 * Claim floor (hard): no customer, no deployment, no per-product metric.
 * Every number is quoted at the family level from krim-content.md's
 * Proof — impact table, carrying the modelled / own-baseline frame. Never
 * attach a figure to an individual product.
 *
 * Server component — all substance in the rendered HTML, no client devices.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import EngineRail from '@/components/loan-products/EngineRail'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Loan Products',
  description:
    'KrimOS runs one validated engine under every loan product — only the signal, rulebook, cadence and cure path change.',
  alternates: { canonical: 'https://www.krim.ai/loan-products' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Loan Products — Krim',
    description:
      'KrimOS runs one validated engine under every loan product — only the signal, rulebook, cadence and cure path change.',
    url: 'https://www.krim.ai/loan-products',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Lending', item: 'https://www.krim.ai/lending' },
    { '@type': 'ListItem', position: 3, name: 'Loan Products', item: 'https://www.krim.ai/loan-products' },
  ],
}

// The four things that configure per product — krim-content.md · "Solutions — by loan product".
const CONFIG = [
  {
    label: 'Signal',
    body: 'What the file is underwritten on: a bureau score, a GST filing, a purity certificate, a property title.',
  },
  {
    label: 'Rulebook',
    body: 'The conduct and disclosure framework governing the product, checked at the gate before an action leaves the building.',
  },
  {
    label: 'Cadence',
    body: 'The rhythm servicing keeps: monthly, weekly, revolving, or scheduled to a harvest.',
  },
  {
    label: 'Cure',
    body: 'What happens when a borrower falls behind: hardship and restructuring, a repossession route, an auction, a group conversation.',
  },
]

type Product = { name: string; signal: string; body: string }
type Family = {
  key: string
  eyebrow: string
  heading: string
  lead: string
  products: Product[]
  impact: React.ReactNode
}

// krim-content.md · "Solutions — by loan product" — four families, prose per docs/copy/loan-products.md.
const FAMILIES: Family[] = [
  {
    key: 'speed',
    eyebrow: 'Where speed is the product',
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
    eyebrow: 'Lending against something real',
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
    eyebrow: 'Credit that reads a balance sheet',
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
    eyebrow: "Lending on a calendar you don't set",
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

export default function LoanProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader />
      <main className="relative z-10">
        {/* ════════════════════ 1 · Hero ════════════════════ */}
        <Section className="!pt-24">
          <div className="mx-auto max-w-[820px] text-center">
            <Reveal>
              <Eyebrow>One engine, every book</Eyebrow>
              <h1 className="mt-5 font-serif text-display-hero text-ink">
                <span className="text-grad-carved">One engine</span> behind every loan you write.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mx-auto mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                The same runtime carries a gold loan and a thirty-year mortgage. Only the signal,
                the rulebook and the rhythm change.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
                <CTA href="/contact">Book a demo</CTA>
                <CTA href="/krimos" variant="secondary">
                  See how it works
                </CTA>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ════════════════════ 2 · The part that never moves ════════════════════ */}
        <Section hairline>
          <Reveal>
            <Eyebrow tone="cyan">Under every product</Eyebrow>
            <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
              The engine never changes. The loan always does.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              Every action KrimOS takes follows one sequence — perceive, reason, plan, validate,
              act. Nothing executes until it clears the{' '}
              <span className="text-mint">33-validator gate</span>, and everything that clears it
              lands on <span className="text-mint">one ledger</span> with its reasoning attached.
              That is as true of a two-wheeler loan as it is of a working-capital line.
            </p>
          </Reveal>

          <div className="mt-14 grid items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
            <Reveal delay={0.1} className="hidden md:block">
              <EngineRail size="lg" />
            </Reveal>
            <Reveal delay={0.1} className="min-w-0 md:hidden">
              <EngineRail size="lg" orientation="horizontal" className="justify-center overflow-x-auto" />
            </Reveal>

            <div>
              <p className="max-w-[54ch] font-sans text-body text-ink-2">
                What gets configured per product is narrower than most lenders expect, and it
                comes down to four things.
              </p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {CONFIG.map((c, i) => (
                  <Reveal key={c.label} delay={0.1 + i * 0.08}>
                    <div className="glass flex h-full flex-col p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mint">
                        {c.label}
                      </p>
                      <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-ink-2">{c.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <p className="mt-7 max-w-[54ch] font-sans text-body text-ink-2">
                Get those four right and a new product is a configuration of the runtime you
                already run.
              </p>
            </div>
          </div>
        </Section>

        {/* ════════════════════ 3 · From a gold chain to a thirty-year mortgage ════════════════════ */}
        <Section hairline>
          <Reveal>
            <Eyebrow>Across the book</Eyebrow>
            <h2 className="mt-4 max-w-[26ch] font-serif text-display-1 text-ink">
              From a gold chain to a thirty-year mortgage.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              Four families of credit, each with its own signal, its own rulebook and its own way
              of going wrong. One runtime underneath all of them.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
              Ranges are modelled on a mid-sized lender at full deployment. Yours are measured
              against your own baseline in the 30-day proof of value, before anything goes live.
            </p>
          </Reveal>

          <div className="mt-16 flex flex-col gap-16">
            {FAMILIES.map((fam, fi) => (
              <div key={fam.key}>
                <Reveal delay={0.05} className="min-w-0">
                  <EngineRail
                    size="sm"
                    orientation="horizontal"
                    animate={false}
                    className="mb-6 overflow-x-auto"
                  />
                </Reveal>
                <Reveal delay={0.08}>
                  <h3 className="max-w-[26ch] font-serif text-[1.7rem] leading-tight text-ink md:text-[1.9rem]">
                    {fam.heading}
                  </h3>
                  <p className="mt-4 max-w-[62ch] font-sans text-body text-ink-2">{fam.lead}</p>
                </Reveal>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {fam.products.map((p, i) => {
                    const isLonelyLast = fam.products.length % 4 === 1 && i === fam.products.length - 1
                    return (
                      <Reveal
                        key={p.name}
                        delay={(i % 4) * 0.06}
                        className={isLonelyLast ? 'lg:col-start-2 lg:col-span-2' : ''}
                      >
                        <div className="glass lume flex h-full flex-col items-start p-6">
                          <span aria-hidden className="block h-[3px] w-8 rounded-full bg-mint/70" />
                          <h4 className="mt-4 font-serif text-[1.1rem] leading-snug text-ink">{p.name}</h4>
                          <p className="mt-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-mint">
                            Signal: {p.signal}
                          </p>
                          <p className="mt-3 flex-1 font-sans text-[13.5px] leading-relaxed text-ink-2">
                            {p.body}
                          </p>
                        </div>
                      </Reveal>
                    )
                  })}
                </div>

                <Reveal delay={0.1}>
                  <p className="mt-6 max-w-[70ch] font-sans text-[13.5px] leading-relaxed text-ink-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-3">
                      Likely impact ·{' '}
                    </span>
                    {fam.impact}
                  </p>
                </Reveal>

                {fi < FAMILIES.length - 1 && (
                  <div aria-hidden className="mt-16 h-px w-full bg-white/[0.06]" />
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* ════════════════════ 4 · The law travels with the loan ════════════════════ */}
        <Section hairline className="!py-14">
          <Reveal>
            <GlassCard className="mx-auto max-w-[760px] p-7 text-center md:p-8">
              <Eyebrow>The rulebook</Eyebrow>
              <p className="mx-auto mt-3 max-w-[56ch] font-sans text-body text-ink-2">
                A mortgage and a microfinance loan answer to different conduct rules, and both of
                them answer to whichever market they are written in. The gate holds the product&rsquo;s
                rules and the jurisdiction&rsquo;s rules at the same time, and clears an action against
                both <span className="text-mint">before it executes</span>.
              </p>
              <a
                href="/lending#compliance"
                className="mt-5 inline-flex items-center gap-2 font-sans text-[14.5px] text-mint underline-offset-4 hover:underline"
              >
                Compliance by jurisdiction
                <span aria-hidden className="transition-transform duration-fast group-hover:translate-x-0.5">→</span>
              </a>
            </GlassCard>
          </Reveal>
        </Section>

        {/* ════════════════════ 5 · Close ════════════════════ */}
        <Section hairline>
          <Reveal>
            <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                Start with the book that costs you most.
              </h2>
              <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Choose the product where cost to serve or roll rate hurts hardest, and we will run
                it against your own baseline in a 30-day proof of value before anything touches
                production.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <CTA href="/contact">Book a demo</CTA>
                <CTA href="/krimos" variant="secondary">
                  See how it works
                </CTA>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
