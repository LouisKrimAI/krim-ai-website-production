/**
 * LoanProductsBody — the /loan-products page, shared by the Global page
 * (app/loan-products/page.tsx) and each regional variant
 * (app/[region]/loan-products/page.tsx). The taxonomy itself differs per
 * region, so `families` is a full content prop.
 *
 * 2026-09-21 rebuild, after the owner asked what the five-step bar was for and
 * whether we had looked at how the platform configures a product. We had not.
 * Verified on krim-ai-platform `origin/GTM` (the claim authority, not `main`):
 *  - a product is a `loan_products` row per lender: productCode, productType,
 *    a VERSION and effective dates, tenure bounds, and its own rule tables —
 *    product_interest_rules, product_emi_config, product_penalty_rules,
 *    product_collection_rules, product_write_off_rules — plus strategies and
 *    workflow_definitions;
 *  - creating one (LoanProductService.createLoanProduct, shared by the REST
 *    route and the PROD_CREATE_PRODUCT Kriya) generates its underwriting rules
 *    and seeds its onboarding workflow;
 *  - a limit that has not been set is never defaulted: LtvService "absent =>
 *    REFER, never a code default", matching the verified claim list;
 *  - EDITING a product upserts its rule rows and updates the product in place
 *    (api/loan-products.ts PUT routes) — it does not mint a new version. So
 *    never say "every change is on record" or "a new variant is a new version";
 *  - LOAN_PRODUCTS permission is granted to each lender org's admin roles
 *    (migration 20260405_add_loan_products_permission), so "rules you control"
 *    is true;
 *  - per docs/internal/krimos-deck-vs-build.md (GTM, 2026-09-21), Nyāya blocks
 *    only agent and copilot paths — direct writes are checked after and are
 *    advisory. So the gate claim is "every action a CO-WORKER takes", never
 *    "every action".
 * Do NOT reintroduce the per-product "never" rules (krim-nyaya/yogyata-
 * checker.ts PRODUCT_RULES): they are wired in but keyed to action names no
 * Kriya uses (the executor passes the kriyaId), so they never fire.
 *
 * Server component. Every product is visible in the HTML; nothing is behind
 * interaction.
 */

import Reveal from '@/components/Reveal'
import type { Family } from '@/components/loan-products/families'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

const DEMO = '/contact'

// One identity hue per family, the house pattern for a set of peers
// (components/home/TrustPillars.tsx gives its four pillars four hues). The
// hue is only ever a wash, a rim, a bar and the family's name; product text
// stays ink so it reads the same on every panel. Mint is deliberately NOT a
// family hue: on this page mint means the validation gate, whose panel is the
// page's one mint card.
const FAMILY_HUE: Record<string, string> = {
  consumer: 'var(--cyan-rgb)',
  secured: 'var(--gold-rgb)',
  business: 'var(--azure-rgb)',
  priority: 'var(--ice-rgb)',
  education: 'var(--ice-rgb)',
}
// gold's corner wash reads muddy at the shared strength
const FAMILY_WASH: Record<string, string> = { secured: '0.1' }

// Tenor phrases in a region's section heading that must not break at their
// hyphen ("thirty-year", "twenty-five years"). Capturing group, so split()
// keeps the phrase itself as its own part.
const TENOR = /(thirty-year|twenty-five years)/

// families.ts wraps one short phrase per line in **...**; render it in bright
// ink (HOUSE-STYLE §10: bright ink = emphasis).
function emphasise(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-ink">
        {part}
      </span>
    ) : (
      part
    )
  )
}

export type LoanProductsContent = {
  families: Family[]
  /** The hero's illustrative pair, e.g. "a gold loan and a home loan".
   *  Rendered after "KrimOS runs". */
  heroExample: string
  /** The products section's contrast-pair heading. */
  sectionHeading: string
  /** The sentence before the compliance link under the gate panel. The
   *  default says the gate carries each market's rules, which only holds for
   *  encoded markets; /sea and /mena pass their own. */
  complianceLine?: string
  /** Where "Compliance by jurisdiction" points: the region's own Lending page
   *  on a regional variant. */
  complianceHref?: string
}

export default function LoanProductsBody({
  families,
  heroExample,
  sectionHeading,
  complianceLine = 'The same gate carries each market\u2019s rules.',
  complianceHref = '/lending#compliance',
}: LoanProductsContent) {
  return (
    <main className="relative z-10">
      {/* ════════════════════ 1 · Hero ════════════════════ */}
      <Section className="!pt-24">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal ground>
            <Eyebrow>Every product on your shelf</Eyebrow>
            <h1 className="mt-5 font-serif text-display-hero text-ink">
              <span className="text-grad-carved">One engine</span> behind every loan you write.
            </h1>
          </Reveal>
          <Reveal delay={0.12} ground>
            <p className="mx-auto mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
              KrimOS runs {heroExample} on one runtime, and holds each loan to its own rules.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <CTA href={DEMO}>Book a demo</CTA>
              <CTA href="/krimos" variant="secondary">
                See how it works
              </CTA>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ════════════════════ 2 · The book ════════════════════ */}
      <Section hairline className="!pt-20">
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <Eyebrow>Across the book</Eyebrow>
            <h2 className="mt-4 font-serif text-display-1 text-ink">
              {/* keep the tenor phrase whole: a hyphen is a legal break point */}
              {sectionHeading.split(TENOR).map((part, i) =>
                TENOR.test(part) ? (
                  <span key={i} className="whitespace-nowrap">
                    {part}
                  </span>
                ) : (
                  part
                )
              )}
            </h2>
            <p className="mx-auto mt-6 max-w-[56ch] font-sans text-body-lg text-ink-2">
              Grouped the way a lender&rsquo;s book is. <span className="text-ink">Karta</span>,
              Krim&rsquo;s autonomous co-workers, run every one of them on the same runtime.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col gap-5">
          {families.map((fam) => (
            <Reveal key={fam.key}>
              <div
                className="hue-panel"
                style={
                  {
                    ['--rgb' as string]: FAMILY_HUE[fam.key] ?? '255,255,255',
                    ['--wash' as string]: FAMILY_WASH[fam.key] ?? '0.15',
                  } as React.CSSProperties
                }
              >
                <div className="hue-inner grid gap-8 p-8 md:p-10 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)] lg:items-baseline lg:gap-12 lg:p-12">
                  <div>
                    <span aria-hidden className="hue-bar" />
                    <h3 className="hue-text mt-5 font-serif text-display-3">{fam.short}</h3>
                  </div>
                  <ul role="list" className="flex flex-col divide-y divide-soft">
                    {fam.products.map((p) => (
                      <li
                        key={p.name}
                        className="grid gap-1.5 py-5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,290px)_minmax(0,1fr)] md:items-baseline md:gap-8"
                      >
                        <p className="flex items-baseline gap-3 font-serif text-display-4 text-ink">
                          <span aria-hidden className="hue-tick" />
                          {p.name}
                        </p>
                        <p className="font-sans text-body text-ink-2">{emphasise(p.primary)}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ════════════════════ 3 · How a product is configured ════════════════════ */}
      <Section hairline>
        <Reveal ground>
          <div className="mx-auto max-w-[760px] text-center">
            <Eyebrow>Under every product</Eyebrow>
            <h2 className="mt-4 font-serif text-display-1 text-ink">
              Every loan product is a set of rules you control.
            </h2>
            <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
              Each product carries its own rules, dated and versioned, and runs on{' '}
              <span className="text-ink">the same engine</span> as the rest of your book.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <GlassCard className="flex h-full flex-col p-8 md:p-10">
              <span aria-hidden className="block h-[3px] w-12 rounded-full bg-cyan/70" />
              <Eyebrow className="mt-6">Set by you</Eyebrow>
              <h3 className="mt-4 font-serif text-display-2 text-ink">Priced and serviced its own way</h3>
              <p className="mt-4 font-sans text-body text-ink-2">
                Interest, repayment schedule, penalties, collections and write-off, set product
                by product. A new variant goes live{' '}
                <span className="text-ink">without a software release</span>.
              </p>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <GlassCard className="flex h-full flex-col p-8 md:p-10">
              <span aria-hidden className="block h-[3px] w-12 rounded-full bg-cyan/70" />
              <Eyebrow className="mt-6">Live from day one</Eyebrow>
              <h3 className="mt-4 font-serif text-display-2 text-ink">Underwritten on its own terms</h3>
              <p className="mt-4 font-sans text-body text-ink-2">
                A new product gets its own underwriting rules and{' '}
                <span className="text-ink">onboarding workflow</span> when it is created, and
                carries collection strategies of its own.
              </p>
            </GlassCard>
          </Reveal>

          {/* the page's one mint card: mint here means exactly what it means
              everywhere on the site, the validation gate */}
          <Reveal delay={0.12} className="lg:col-span-2">
            <div className="hue-panel" style={{ ['--rgb' as string]: 'var(--mint-rgb)' } as React.CSSProperties}>
              <div className="hue-inner grid gap-6 p-8 md:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14 lg:p-12">
                <div>
                  <span aria-hidden className="hue-bar" />
                  <Eyebrow tone="mint" className="mt-5">
                    The gate
                  </Eyebrow>
                  <h3 className="mt-4 font-serif text-display-2 text-ink">One gate under all of them</h3>
                </div>
                <p className="font-sans text-body-lg text-ink-2">
                  Every action a co-worker takes, on every product, clears the same validation
                  gate before it runs.
                  Where a limit hasn&rsquo;t been set, the gate{' '}
                  <span className="text-ink">sends the action to a person</span> instead of
                  guessing.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} ground>
          <p className="mx-auto mt-10 max-w-[60ch] text-center font-sans text-body text-ink-2">
            {complianceLine}{' '}
            <a
              href={complianceHref}
              className="group inline-flex items-center gap-1.5 whitespace-nowrap text-mint underline-offset-4 hover:underline"
            >
              Compliance by jurisdiction
              <span aria-hidden className="transition-transform duration-fast group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </p>
        </Reveal>
      </Section>

      {/* ════════════════════ 4 · Close ════════════════════ */}
      <Section hairline>
        <Reveal>
          <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
            <h2 className="font-serif text-display-3 leading-tight text-ink">
              Bring us your most expensive book.
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
              One runtime runs every product on it, tested against your own numbers in a{' '}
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
