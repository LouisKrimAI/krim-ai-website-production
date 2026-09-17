/**
 * LoanProductsBody — the /loan-products page's full content, extracted so
 * both the Global page (app/loan-products/page.tsx) and each regional
 * variant (app/[region]/loan-products/page.tsx) render the same structure.
 * Unlike Lending/Trust (a small compliance-section delta), this page's
 * region-to-region difference is real: the product taxonomy itself changes
 * (India's gold loans and Kisan Credit Card have no USA equivalent; USA's
 * HELOC and SBA loans have no direct India equivalent) — so `families` is a
 * full content prop, plus two short illustrative-example strings used in
 * the hero and the "Across the book" heading, so a USA reader isn't shown
 * "gold chain" imagery with no gold-loan family on the page. The four-thing
 * configuration framing (Signal/Rulebook/Cadence/Cure) and the closing
 * sections are universal and stay hardcoded here, shared by every region.
 * Server component — all substance in the rendered HTML, no client devices.
 */

import Reveal from '@/components/Reveal'
import EngineRail from '@/components/loan-products/EngineRail'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

// The four things that configure per product — krim-content.md · "Solutions — by loan product".
// Universal across every region: the axis names and their definitions don't change, only which
// products plug into them (that's `families`, passed in).
const CONFIG = [
  {
    label: 'Signal',
    body: 'What the file is underwritten on: a bureau score, a business filing, an asset appraisal, a property title.',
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
    body: 'What happens when a borrower falls behind: hardship and restructuring, a repossession route, an auction, a structured plan.',
  },
]

export type Product = { name: string; signal: string; body: string }
export type Family = {
  key: string
  heading: string
  lead: string
  products: Product[]
  impact: React.ReactNode
}

export type LoanProductsContent = {
  families: Family[]
  /** The hero's illustrative product pair — e.g. "a gold loan and a
   *  thirty-year mortgage" (India) or "a credit card and a thirty-year
   *  mortgage" (USA). Rendered verbatim after "The same runtime carries". */
  heroExample: string
  /** The "Across the book" section's contrast-pair heading — e.g. "From a
   *  gold chain to a thirty-year mortgage." (India) or "From a checkout
   *  line to a thirty-year mortgage." (USA). */
  sectionHeading: string
}

export default function LoanProductsBody({ families, heroExample, sectionHeading }: LoanProductsContent) {
  return (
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
              The same runtime carries {heroExample}. Only the signal, the rulebook and the
              rhythm change.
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
            That is as true of a personal loan as it is of a business loan.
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

      {/* ════════════════════ 3 · Across the book ════════════════════ */}
      <Section hairline>
        <Reveal>
          <Eyebrow>Across the book</Eyebrow>
          <h2 className="mt-4 max-w-[26ch] font-serif text-display-1 text-ink">
            {sectionHeading}
          </h2>
          <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
            {families.length > 1
              ? `${families.length} families of credit, each with its own signal, its own rulebook and its own way of going wrong. One runtime underneath all of them.`
              : 'Each product has its own signal, its own rulebook and its own way of going wrong. One runtime underneath all of them.'}
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
            Ranges are modeled on a mid-sized lender at full deployment. Yours are measured
            against your own baseline in the 30-day proof of value, before anything goes live.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-16">
          {families.map((fam, fi) => (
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

              {/* 6-product families (e.g. USA's Business & institutional) resolve
                  to an even 3×2 grid instead of an unbalanced 4+2 trailing row
                  under the default 4-column layout every other family size uses. */}
              <div
                className={`mt-8 grid gap-4 sm:grid-cols-2 ${
                  fam.products.length % 3 === 0 && fam.products.length % 4 !== 0
                    ? 'lg:grid-cols-3'
                    : 'lg:grid-cols-4'
                }`}
              >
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

              {fi < families.length - 1 && (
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
              A mortgage and a small-dollar loan answer to different conduct rules, and both of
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
              it against your own baseline in a{' '}
              <span className="text-mint">30-day proof of value</span> before anything touches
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
  )
}
