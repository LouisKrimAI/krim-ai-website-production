/**
 * LendingBody — the /lending page's full content, extracted so both the
 * Global page (app/lending/page.tsx) and each regional variant
 * (app/[region]/lending/page.tsx) render the exact same structure, sharing
 * ~90% of the page. The only thing that varies is `compliance`: which
 * market's framework JurisdictionTabs shows first (its default-active tab
 * is index 0 — see lib/jurisdictions.ts's jurisdictionsLeadingWith), and an
 * optional one-line note naming that market's anchor framework. Everything
 * else — hero, problem, lifecycle, operations, impact, deployment, close — is identical
 * across every variant; forking those per region would be pure duplication.
 * Server component — all substance in the rendered HTML.
 */

import type { ReactNode } from 'react'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import JurisdictionTabs, { type Jurisdiction } from '@/components/trust/JurisdictionTabs'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'
import { WORKLOADS, DISBURSEMENT_NOTE, type LifecycleStage } from '@/lib/surfaces'

const DEMO = '/contact'

// The whole loan, both sides of the wall — krim-content.md · lifecycle table.
const LIFECYCLE: { key: LifecycleStage; stage: string }[] = [
  { key: 'sourcing', stage: 'Acquisition & onboarding' },
  { key: 'underwriting', stage: 'Underwriting & decision' },
  { key: 'disbursal', stage: 'Disbursal' },
  { key: 'servicing', stage: 'Servicing' },
  { key: 'collections', stage: 'Collections & hardship' },
  { key: 'closure', stage: 'Closure & re-engagement' },
]

/**
 * The lender's own operations, either side of the loan file: who it shares risk
 * with, where the cash sits, and who it sends out. The site had never named
 * these, which under-sold three domains the platform genuinely carries.
 *
 * Laid out as free-height two-column ROWS, not an equal-height card grid —
 * HOUSE-STYLE §14, with /loan-products as the reference: the three differ in
 * row count by design, so a grid would trap space under the shorter ones.
 *
 * One peer hue (azure) across all three panels. Per design-tokens §1 azure is
 * the identity hue for a *set of peers* and carries no meaning, which leaves
 * the meaning colours free to do their real work in the copy: mint where an
 * action is checked or proven, gold on the one boundary that matters here.
 *
 * CLAIM BOUNDARY — read before editing a word of this. Outbound money does not
 * move through Krim: the payout path is deliberately unwired. Treasury and
 * partner commissions COMPUTE, RECONCILE and INSTRUCT. Never "pays",
 * "disburses", "settles" (the verb), "moves money". Co-lending models the
 * originating lender's side only, has no screen of its own (no "desk",
 * "console" or "dashboard" for it), and the modelled guarantee is DLG — never
 * FLDG. Direct assignment, portfolio buy-outs and securitisation are out of
 * scope on this page.
 */
const OPERATIONS: {
  name: string
  eyebrow: string
  what: string
  rows: { label: string; body: ReactNode }[]
}[] = [
  {
    eyebrow: 'Risk you share',
    name: 'Co-lending',
    what: 'KrimOS carries the originating lender’s side of the arrangement.',
    rows: [
      {
        label: 'The arrangement record',
        body: (
          <>
            The RBI (Co-Lending Arrangements) Directions, 2025, modelled across sixteen typed
            tables, with <span className="text-mint">each clause quoted at the constraint that
            enforces it</span>.
          </>
        ),
      },
      {
        label: 'Terms per product line',
        body: (
          <>
            Partners and agreements are versioned, and a loan whose product the agreement version
            does not list is <span className="text-mint">refused outright</span>.
          </>
        ),
      },
      {
        label: 'No edit, no delete',
        body: (
          <>
            A change is a new version, proposed and approved, with the approver’s own authority{' '}
            <span className="text-ink">re-read at the moment of decision</span>.
          </>
        ),
      },
      {
        label: 'Escrow, cover and the booking window',
        body: (
          <>
            The paragraph-26 escrow and its manner of appropriation, a DLG cover with its
            invocation ledger, and the paragraph-22 booking window held by a scheduled job.
          </>
        ),
      },
      {
        label: 'Books already co-lent',
        body: <>A migration path brings loans co-lent on your old books onto the record.</>,
      },
    ],
  },
  {
    eyebrow: 'Cash behind the book',
    name: 'Treasury',
    what: 'The daily cash-flow spine, with an operator console over it.',
    rows: [
      {
        label: 'Tied out to the ledger',
        body: (
          <>
            Bank-statement reconciliation with{' '}
            <span className="text-ink">general-ledger tie-out</span>, and the exceptions queued
            for someone to work.
          </>
        ),
      },
      {
        label: 'The funding book',
        body: (
          <>
            Facilities and governed drawdown, with interest accrual and floating-rate resets
            computed off the same book.
          </>
        ),
      },
      {
        label: 'Liquidity and rate risk',
        body: (
          <>
            Asset-liability management, liquidity coverage, stress testing and interest-rate risk
            in the banking book, all off the same positions. Investments are held inside each
            counterparty’s limit.
          </>
        ),
      },
      {
        label: 'What each partner is owed',
        body: (
          <>
            Every share is recomputed independently and{' '}
            <span className="text-mint">checked back against gross collections</span>. A run that
            does not agree is marked broken and goes no further.
          </>
        ),
      },
      {
        label: 'Returns on the regulator’s calendar',
        body: <>Regulatory reporting runs to the regulator’s own return calendar.</>,
      },
    ],
  },
  {
    eyebrow: 'Work you send out',
    name: 'Agencies and vendors',
    what: 'Every outside firm you work through, from the day you empanel one to what it earns.',
    rows: [
      {
        label: 'Empanelment to commission',
        body: (
          <>
            Onboarding, branch mapping, loan allocation, field visits and commission, each a stage
            of the same lifecycle.
          </>
        ),
      },
      {
        label: 'The agencies on your roster',
        body: (
          <>
            Direct selling agents, recovery agencies, legal firms, field-investigation agencies,
            valuers, repossession agencies, BPOs and audit firms,{' '}
            <span className="text-ink">each with its own rules</span>.
          </>
        ),
      },
      {
        label: 'Each partner sees only its own work',
        body: (
          <>
            A partner signs in to a portal of its own, sees the loans and visits allocated to it,
            and <span className="text-mint">cannot reach past them</span>.
          </>
        ),
      },
      {
        label: 'Commissions that reconcile',
        body: <>Earnings are computed and reconciled against the allocations and visits on record.</>,
      },
    ],
  },
]

// A plain claim first, then the figure that quantifies it, with a unit caption that
// names what the number measures. Ranges, against the institution's own baseline
// (krim-content.md · proof) — illustrative, not promised. Unit-less by design, so
// this section needs no per-region currency handling.
const IMPACT = [
  { area: 'Origination', claim: 'More documents cleared per analyst', value: '5–10×', unit: 'throughput per FTE' },
  { area: 'Servicing', claim: 'Handled without a human', value: '2 in 3', unit: 'servicing contacts' },
  { area: 'Collections', claim: 'Lower early roll-rate', value: '26.5%', unit: 'early roll rate, from 32%' },
  { area: 'Compliance', claim: 'Faster to audit-ready reporting', value: 'Minutes', unit: 'down from days' },
]

// Three modes, one architecture — krim-content.md · sovereignty & deployment.
const DEPLOYMENTS = [
  {
    name: 'Sovereign on-prem', aud: 'Default · Tier-1 banks',
    body: 'The full stack inside your own data centre. Model, data and every action stay behind walls you already trust.',
  },
  {
    name: 'Hybrid', aud: 'Default · mid-market',
    body: 'Data and inference on-prem; orchestration and updates from Krim cloud. A line drawn where your regulator wants it.',
  },
  {
    name: 'Managed', aud: 'Fintechs · pilots',
    body: 'Run for you in your preferred sovereign cloud region, kept in-jurisdiction.',
  },
]

export type ComplianceContent = {
  jurisdictions: Jurisdiction[]
  /** One extra sentence appended to the section intro, naming the visitor's
   *  own anchor framework. Omit for the Global page (the generic line already
   *  covers it). */
  note?: string
  /** Section overrides for regions whose markets KrimOS is designed to fit
   *  rather than has encoded (/sea, /mena): the default eyebrow, heading and
   *  intro say the law is already applied, which is only true of the encoded
   *  markets. When `intro` is given it replaces the default intro AND the
   *  note. Pair with `status: 'designed'` jurisdictions. */
  eyebrow?: string
  heading?: string
  intro?: ReactNode
  /** Status line in the designed tone, e.g. "Designed around". */
  designedLabel?: string
}

export default function LendingBody({ compliance }: { compliance: ComplianceContent }) {
  return (
    <main className="relative z-10">
      {/* ════════════════════ 1 · Hero ════════════════════ */}
      <Section className="!pt-24 !pb-24 min-h-[85vh] flex items-center [&>div]:w-full">
        <div className="mx-auto max-w-[860px] text-center">
          <Reveal ground>
            <Eyebrow>Lending</Eyebrow>
            <h1 className="mt-5 font-serif text-display-hero text-ink">
              Run the <span className="text-grad-carved">whole loan lifecycle</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.12} ground>
            <p className="mx-auto mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
              Every customer conversation and every back-office task, application to payoff, on one
              system that <span className="text-mint">validates each action before it fires</span>.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <CTA href={DEMO}>Book a demo</CTA>
              <CTA href="/krimos" variant="secondary">
                Explore KrimOS
              </CTA>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ════════════════════ 2 · The problem ════════════════════ */}
      <Section hairline>
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
          <Reveal ground>
            <div>
              <Eyebrow tone="gold">Why lending stalls</Eyebrow>
              <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                The work is manual because the AI couldn&rsquo;t be proven.
              </h2>
              <p className="mt-7 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Lending runs on two workforces, the people who speak to customers and the people
                who keep the books, held apart by tickets, spreadsheets and hand-offs. Together
                they are <span className="text-ink">40–60% of what every loan costs</span>. AI
                could close the gap, but a regulated action you can&rsquo;t explain is a risk no
                lender will take. So the work stays manual.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <GlassCard accent className="p-8 md:p-10">
              <p className="font-serif text-[clamp(1.4rem,2.4vw,1.85rem)] leading-snug text-ink">
                KrimOS gates every action before it fires, so the work you couldn&rsquo;t trust
                to software becomes work you can.
              </p>
              <p className="mt-6 font-mono text-label-micro uppercase tracking-[0.18em] text-mint">
                Validated, not audited after the fact
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      {/* ════════════════════ 3 · The lifecycle, as work ════════════════════
              This used to split every stage into "Kira · customer" and "Karta ·
              back office" — a two-family taxonomy that fights the four families
              on /solutions, and that describes our architecture rather than the
              buyer's operation.

              It now carries the WORKLOADS instead: the economically distinct
              pieces of work, each tagged with the desk whose budget it comes out
              of. That is the deck's most persuasive detail and nothing else on
              the site names a cost centre. Same six stages, so the site holds
              one lifecycle list rather than two at different grains. */}
      <Section id="lifecycle" hairline>
        <Reveal ground>
          <Eyebrow tone="cyan">Where the money goes</Eyebrow>
          <h2 className="mt-4 max-w-[26ch] font-serif text-display-1 text-ink">
            Every one of these comes out of someone&rsquo;s budget today.
          </h2>
          <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
            The pieces of work a lending operation repeats, each tagged with{' '}
            <span className="text-ink">the desk that pays for it now</span>.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-10">
          {LIFECYCLE.map((s, i) => {
            const items = WORKLOADS.filter((w) => w.stage === s.key)
            // the tag row is reserved across a whole stage so the names in a row
            // share a baseline, and dropped entirely where no card carries one
            const marked = items.some((w) => w.first)
            return (
              <Reveal key={s.stage} delay={Math.min(i, 3) * 0.06}>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span aria-hidden className="block h-[3px] w-12 shrink-0 self-center rounded-full bg-mint/70" />
                    <h3 className="font-serif text-display-2 text-ink">{s.stage}</h3>
                  </div>
                  <ul className="mt-5 grid auto-rows-fr gap-4 md:grid-cols-3">
                    {items.map((w) => (
                      <li key={w.name}>
                        <div
                          className="glass lume flex h-full flex-col p-6"
                          style={
                            w.first
                              ? { borderColor: 'rgb(var(--c-mint) / 0.34)' }
                              : undefined
                          }
                        >
                          {marked && (
                            <p className="mb-3 font-mono text-label-micro uppercase text-mint">
                              {w.first ? 'First deployment' : <span aria-hidden>&nbsp;</span>}
                            </p>
                          )}
                          <p className="font-serif text-display-4 text-ink">{w.name}</p>
                          <p className="mt-auto pt-5 font-mono text-label-micro uppercase text-ink-3">
                            <span className="text-mint">Budget</span> {w.owner}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1} ground>
          <div className="mt-12 flex flex-col gap-4">
            <p className="max-w-[72ch] font-sans text-body text-ink-2">{DISBURSEMENT_NOTE}</p>
            <p className="font-sans text-body-sm text-ink-3">
              See how this plays out by product in the{' '}
              <Link href="/loan-products" className="text-mint underline-offset-4 hover:underline">
                loan products catalogue
              </Link>
              , or where each one gets done in{' '}
              <Link href="/solutions" className="text-mint underline-offset-4 hover:underline">
                solutions
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </Section>

      {/* ════════════════════ 4 · The lender's own operations ════════════════════
              Sits here on purpose: section 3 walks the loan, section 5 walks the
              law. These three are the institution's own side of the book, and
              two of them (the 2025 Directions at the constraint, maker-checker
              on every change) hand straight off to the compliance section. */}
      <Section id="operations" hairline>
        <Reveal ground>
          <Eyebrow>Beyond the loan file</Eyebrow>
          <h2 className="mt-4 max-w-[30ch] font-serif text-display-1 text-ink">
            Co-lending, treasury and your agencies run on the same record as the loan.
          </h2>
          <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
            A lending business shares risk with partners, funds its own book, and sends work out to
            the field. KrimOS keeps all three on{' '}
            <span className="text-ink">one versioned record</span>, with each rule{' '}
            <span className="text-mint">enforced at the record itself</span>.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-5">
          {OPERATIONS.map((op) => (
            <Reveal key={op.name}>
              <div
                className="hue-panel"
                style={
                  {
                    ['--rgb' as string]: 'var(--azure-rgb)',
                    // one hue across all three: identity, not meaning, so a
                    // quieter wash than /loan-products, where it distinguishes
                    ['--wash' as string]: '0.1',
                  } as React.CSSProperties
                }
              >
                <div className="hue-inner grid gap-8 p-8 md:p-10 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-12 lg:p-12">
                  {/* below lg the rail stacks above the rows, where gap-8 alone
                      is narrower than the gap between two rows — so it takes a
                      divider in the rows' own hairline language */}
                  <div className="border-b border-soft pb-8 lg:border-b-0 lg:pb-0">
                    <span aria-hidden className="hue-bar" />
                    <p className="mt-5 font-mono text-label-micro uppercase text-ink-3">
                      {op.eyebrow}
                    </p>
                    <h3 className="hue-text mt-3 font-serif text-display-3">{op.name}</h3>
                    <p className="mt-4 font-sans text-body-sm leading-relaxed text-ink-2">
                      {op.what}
                    </p>
                  </div>
                  <ul role="list" className="flex flex-col divide-y divide-soft">
                    {op.rows.map((r) => (
                      <li
                        key={r.label}
                        className="grid gap-1.5 py-5 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,250px)_minmax(0,1fr)] md:items-baseline md:gap-8"
                      >
                        <p className="font-serif text-display-4 text-ink">{r.label}</p>
                        <p className="font-sans text-body text-ink-2">{r.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* The money boundary, stated once and in the open. Gold is the boundary
            hue (HOUSE-STYLE §2); it covers both treasury and partner payouts,
            which is why it sits after all three panels rather than inside one. */}
        <Reveal>
          <div
            className="hue-panel mt-5"
            style={
              { ['--rgb' as string]: 'var(--gold-rgb)', ['--wash' as string]: '0.1' } as React.CSSProperties
            }
          >
            <div className="hue-inner p-8 md:p-10 lg:p-12">
              <span aria-hidden className="hue-bar" />
              <p className="mt-5 font-mono text-label-micro uppercase text-gold">
                Computes, reconciles, instructs
              </p>
              <p className="mt-4 max-w-[34ch] font-serif text-display-2 text-ink">
                Money does not move through Krim.
              </p>
              <p className="mt-4 max-w-[68ch] font-sans text-body text-ink-2">
                Treasury positions and partner commissions are calculated and reconciled here, then
                handed on as an instruction. The outbound path{' '}
                <span className="text-ink">stays unwired, and fails closed</span> rather than
                inventing a payment reference.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ════════════════════ 5 · Compliance by jurisdiction ════════════════════ */}
      <Section id="compliance" hairline>
        <Reveal ground>
          <Eyebrow>{compliance.eyebrow ?? 'Compliance, built in'}</Eyebrow>
          <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
            {compliance.heading ?? <>Your jurisdiction&rsquo;s law, applied before each action.</>}
          </h2>
          <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
            {compliance.intro ?? (
              <>
                The same architecture runs in every market. Only the rulebook changes. Each action
                is checked against the law where you lend{' '}
                <span className="text-mint">before it executes</span>, not after.
                {compliance.note && <span className="text-ink"> {compliance.note}</span>}
              </>
            )}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <JurisdictionTabs items={compliance.jurisdictions} designedLabel={compliance.designedLabel} />
        </Reveal>
      </Section>

      {/* ════════════════════ 6 · Impact ════════════════════ */}
      <Section id="impact" hairline>
        <Reveal ground>
          <Eyebrow tone="mint">What changes</Eyebrow>
          <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
            Less work per loan. Fewer losses per book.
          </h2>
          <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
            From origination to compliance: more cleared per person,{' '}
            <span className="text-ink">fewer cases that need a person at all</span>, and early
            arrears that roll forward less often.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT.map((it, i) => (
            <Reveal key={it.area} delay={(i % 4) * 0.07}>
              <div className="glass flex h-full flex-col p-6">
                <p className="font-mono text-label-micro uppercase tracking-[0.16em] text-ink-3">
                  {it.area}
                </p>
                <p className="mt-4 flex-1 font-serif text-display-4 text-ink">
                  {it.claim}
                </p>
                <div className="mt-5">
                  <p className="font-serif text-[clamp(1.9rem,3vw,2.4rem)] leading-none text-mint">
                    {it.value}
                  </p>
                  <p className="mt-1.5 font-sans text-[13px] leading-snug text-ink-2">
                    {it.unit}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08} ground>
          <p className="mx-auto mt-6 max-w-[64ch] text-center font-sans text-caption text-ink-3">
            Modelled on a mid-sized lender at full deployment. Your own book and volumes set
            the range.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="mt-5 flex flex-col gap-3 p-7 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-[54ch] font-sans text-[clamp(1.2rem,1.9vw,1.45rem)] leading-relaxed text-ink-2">
              It sharpens the longer it runs. The first quarter sets your baseline,{' '}
              <span className="text-mint">gains show by Q2</span>, and by year two it is materially
              ahead of go-live.
            </p>
          </GlassCard>
        </Reveal>
      </Section>

      {/* ════════════════════ 7 · Deployment ════════════════════ */}
      <Section hairline>
        <Reveal ground>
          <Eyebrow>How it runs</Eyebrow>
          <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
            Sovereign by construction, wherever you run it.
          </h2>
          <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
            Three deployments, one architecture. Your data and your regulator decide which.
            Whichever you pick, everything stays inside the perimeter you draw, with{' '}
            <span className="text-ink">no foreign API in the loop</span>.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {DEPLOYMENTS.map((d, i) => (
            <Reveal key={d.name} delay={0.05 * i}>
              <GlassCard hover className="flex h-full flex-col p-7">
                <p className="font-mono text-label-micro uppercase tracking-[0.16em] text-ink-3">
                  {d.aud}
                </p>
                <h3 className="mt-3 font-serif text-display-4 text-ink">{d.name}</h3>
                <p className="mt-4 font-sans text-[15px] leading-relaxed text-ink-2">{d.body}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ════════════════════ 8 · Close ════════════════════ */}
      <Section hairline>
        <Reveal>
          <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
            <h2 className="font-serif text-display-3 leading-tight text-ink">
              Grow the book without growing the cost line.
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
              Every conversation handled, every action proven, and an operation that gets
              cheaper to run as it gets busier.{' '}
              <span className="text-mint">Volume stops being a hiring decision.</span>
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <CTA href="/contact">Book a demo</CTA>
              <CTA href="/krimos" variant="secondary">
                Explore KrimOS
              </CTA>
            </div>
          </div>
        </Reveal>
      </Section>
    </main>
  )
}
