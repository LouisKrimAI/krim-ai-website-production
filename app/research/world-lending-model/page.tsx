/**
 * /research/world-lending-model — Kovida, the world lending model.
 *
 * Kovida is Krim's flagship research direction: a complete, safe world model of
 * lending, with an agent harness, spanning the entire stack — origination, a
 * validated AI underwriter, servicing, collections. Presented confidently as the
 * company's
 * direction and an active area of research (see docs/krim-content.md → "Direction
 * — the full lending stack", which supersedes the old "never underwriting" line).
 *
 * VOICE: confident, not defensive. Internal caveats guide the content; they are
 * not voiced as anxious disclaimers (HOUSE-STYLE §10 "Don't over-disclaim"). The
 * one substantive candor — a model is only as good as its accuracy, which is why
 * validation + learning are built in — is framed as a design principle, not a
 * hedge. Do not fabricate live deployments, customers or metrics.
 *
 * REHEARSAL (added from the Dec-2026 decks): Kovida keeps its world-lending-model
 * definition; rehearsal is an EXPANSION of it, never a replacement. Both are true
 * on the page, and the join card in §3 is what holds them together — because the
 * model can predict one action, an agent can check that action; run forward across
 * a whole journey, the same model becomes the room a workload rehearses in. Nothing
 * is added for rehearsal. Delete that card and the page reads as two products.
 * The one engineering-stage line sits under the mechanism in §3, never in the hero
 * (the owner has ruled against a disclaiming banner at the top).
 *
 * Standalone shell (SiteHeader + main z-10 + SiteFooter); the shared research
 * backdrop (the KrimOS lab) is root-mounted via ResearchBackdrop.
 * Grounding: world-model architecture (encode → predict → plan), the lending
 * lifecycle, and the fair-lending / SR 11-7 / EU-AI-Act frame for a safe AI
 * underwriter.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import LifecycleExplorer from '@/components/research/LifecycleExplorer'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Kovida — the world lending model',
  description:
    'Kovida is Krim’s world lending model: a learned, safe model of how lending behaves. Agents simulate every action against it and clear the compliance gate before they act.',
  alternates: { canonical: 'https://www.krim.ai/research/world-lending-model' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Kovida — the world lending model · Krim Research',
    description:
      'Kovida is a learned, safe world model of lending, that AI agents simulate against and clear through the compliance gate before they act, from origination to a validated AI underwriter to collections. Every recorded outcome makes the model sharper, inside the institution’s own walls.',
    url: 'https://www.krim.ai/research/world-lending-model',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Research', item: 'https://www.krim.ai/research' },
    { '@type': 'ListItem', position: 3, name: 'Kovida — the world lending model', item: 'https://www.krim.ai/research/world-lending-model' },
  ],
}

const DEMO_HREF = '/contact'

// The component parts of the model — the "world" it represents.
const COMPONENTS = [
  {
    name: 'The borrower model',
    body: 'A living read on a borrower’s ability and willingness to repay, and how it shifts with income, behaviour and life events. It moves as their life does, so it never goes stale like a fixed credit score.',
    tint: 'mint',
  },
  {
    name: 'Products & cashflows',
    body: 'How a loan’s terms, balances and repayments behave over its life, under each path a borrower might take. It links the way a loan is built to the economics it produces.',
    tint: 'mint',
  },
  {
    name: 'Market & macro',
    body: 'The world outside the loan: interest rates, employment, sector and regional conditions. It captures how a shift out there moves both borrower behaviour and portfolio outcomes.',
    tint: 'mint',
  },
  {
    name: 'Policy & rules',
    body: 'The rules in a form the machine can check: fair-lending law, each jurisdiction’s regulations, the institution’s own risk appetite. Every proposed action is tested against them before it goes ahead.',
    tint: 'mint',
  },
  {
    name: 'Lifecycle dynamics',
    body: 'How a case moves through origination, underwriting, servicing and collections, and how one action at any stage changes what is still possible at the next one.',
    tint: 'mint',
  },
]

/**
 * The rehearsal flow. Six stops, left to right: real work goes into the model,
 * the model carries the workload, and the last stop returns to the model.
 * Colour is the grammar, not decoration — cyan is the simulated run, gold is
 * what it catches and who signs it off, mint is the model and the live book.
 */
const TONE = {
  ink: { bar: 'bg-ink-3/60', chip: 'border-ink-3/40 text-ink-3' },
  mint: { bar: 'bg-mint/70', chip: 'border-mint/40 text-mint' },
  cyan: { bar: 'bg-cyan/70', chip: 'border-cyan/40 text-cyan' },
  gold: { bar: 'bg-gold/70', chip: 'border-gold/50 text-gold' },
} as const

const REHEARSAL: {
  name: string
  body: string
  tone: keyof typeof TONE
  chips?: readonly string[]
}[] = [
  { name: 'Real work', body: 'Your own book, your own policies, your own history.', tone: 'ink' },
  { name: 'Kovida', body: 'The model of your operation, standing in for it.', tone: 'mint' },
  {
    name: 'Simulated workloads',
    body: 'The agent runs the whole journey, every action in sequence.',
    tone: 'cyan',
    chips: ['Collections', 'Onboarding', 'Underwriting'],
  },
  {
    name: 'Violations caught',
    body: 'What would have gone wrong, while nobody was on the other end.',
    tone: 'gold',
    chips: ['Policy breach', 'Consent gap', 'Unsafe action'],
  },
  { name: 'Human approval', body: 'Your risk owners decide what graduates.', tone: 'gold' },
  { name: 'Production', body: 'It goes live having already run.', tone: 'mint' },
]

// The learning loop. Numbering is earned: this is a sequence, and steps 3 and 4
// are bracketed because they are the two that change behaviour, both in
// simulation.
const LOOP: { n: string; name: string; body: string; sim?: boolean }[] = [
  { n: '01', name: 'Observe', body: 'Every action, its reasoning and its result land on one record.' },
  { n: '02', name: 'Feedback', body: 'Operators mark what worked, what was overridden, and why.' },
  { n: '03', name: 'Experiment', body: 'A change to strategy or policy is drafted and tried.', sim: true },
  { n: '04', name: 'Test', body: 'It runs against the model, over history and over the edge cases.', sim: true },
  { n: '05', name: 'Human approval', body: 'A risk owner signs the change before it reaches anything live.' },
  { n: '06', name: 'Release', body: 'It ships as a version, with its evidence attached.' },
  { n: '07', name: 'Monitor', body: 'Live performance is watched against what the rehearsal predicted.' },
]

export default function WorldLendingModelPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader />
      <main className="relative z-10">
        {/* ---- 1 · Hero ---- */}
        <Section className="!pt-24">
          <div className="mx-auto max-w-[900px] text-center">
            <Reveal ground>
              <Eyebrow tone="cyan">Research · Kovida</Eyebrow>
              <h1 className="mt-5 font-serif text-display-hero text-ink">
                <span className="text-grad-carved">Kovida</span>, a world model for lending.
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Kovida is Krim’s model of how a lending operation behaves, learned from the
                outcomes the runtime records and rolled out with each deployment.{' '}
                <span className="text-mint">
                  Agents test an action against Kovida before they take it, and nothing
                  reaches a customer until the compliance gate has cleared it.
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/krimos/kendra" variant="secondary">
                  See the runtime it learns from
                </CTA>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ---- 2 · What a world model is + the structural-alignment hook ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal ground>
              <div>
                <Eyebrow>What a world model is</Eyebrow>
                <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                  Play the action forward before you take it.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  A world model is the AI’s picture of its environment, detailed enough to
                  simulate what an action would do. The aim is for an agent to{' '}
                  <span className="text-ink">simulate an action against the model in a sandbox</span>,
                  checking the likely borrower response and compliance risk, before taking it for real.
                </p>
                <p className="mt-5 max-w-[52ch] font-sans text-body text-ink-2">
                  Lending is where that matters most. Its decisions are consequential and hard to
                  reverse, so testing one before it happens is worth more here than anywhere.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard accent className="p-8 md:p-10">
                <p className="font-mono text-label-micro uppercase tracking-[0.18em] text-cyan">
                  The architecture and the rulebook agree
                </p>
                <p className="mt-5 font-serif text-[clamp(1.35rem,2.4vw,1.8rem)] leading-snug text-ink">
                  “Check an action against its consequences before you take it” is Kovida’s safety
                  property. It is also, in essence, what a regulator asks of a credit decision.
                </p>
                <p className="mt-5 font-sans text-body text-ink-2">
                  It is the same control in both worlds, which is why a world model is the right way
                  to build lending that scales without scaling its risk.
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- 3 · Rehearsal — the mechanism under §2's thesis ----
             §2 states the rehearsal principle ("play the action forward") with
             nothing under it. This section is the mechanism, and the join card
             is what stops the two reading as two products. */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow tone="cyan">Rehearsal</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              Rehearsed in Kovida before production.
            </h2>
            <p className="mt-6 max-w-[64ch] font-sans text-body-lg text-ink-2">
              A model detailed enough to predict what an action would do is also a place you
              can run the work first. Before an agent touches a live book,{' '}
              <span className="text-cyan">its whole workload runs inside Kovida</span> against
              your policies, your data and the borrowers it will actually meet.{' '}
              <span className="text-ink">Whatever breaks, breaks there.</span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass glass-cyan mt-10 p-8 md:p-10">
              <h3 className="max-w-[30ch] font-serif text-display-2 text-ink">
                Kovida predicts one action and rehearses a whole journey.
              </h3>
              <p className="mt-5 max-w-[74ch] font-sans text-body text-ink-2">
                Because Kovida can predict what a single action would do, an agent can check
                that action before it fires. Run forward across a whole journey, the same model
                becomes the room a workload rehearses in before it is given a live one. Nothing
                new is added for rehearsal.{' '}
                <span className="text-ink">
                  Rehearsal is what having a model of your operation lets you do.
                </span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="glass mt-6 p-7 md:p-10">
              {/* 375: one vertical rail down the stack carries the direction.
                  768+: the arrows do, and the rail is gone. The rail sits on
                  this wrapper, not inside the <ol>, which takes only <li>.
                  Three abreast from 768, six only from 1280: six columns inside
                  this panel at 768 leaves ~77px of text per stop, which breaks
                  the captions into nine lines and overlaps the chips. */}
              <div className="relative">
                <span
                  aria-hidden
                  className="absolute bottom-3 left-[3px] top-3 w-0.5 rounded-full bg-ink-3/25 md:hidden"
                />
                <ol className="grid gap-y-7 md:grid-cols-3 md:gap-y-10 xl:grid-cols-6 xl:gap-y-0">
                {REHEARSAL.map((stop, i) => (
                  <li key={stop.name} className="relative pl-7 md:px-3">
                    <span
                      aria-hidden
                      className={`absolute left-0 top-2 h-2 w-2 rounded-full md:hidden ${TONE[stop.tone].bar}`}
                    />
                    <span
                      aria-hidden
                      className={`hidden h-[3px] w-12 rounded-full md:block ${TONE[stop.tone].bar}`}
                    />
                    {i < REHEARSAL.length - 1 && (
                      <span
                        aria-hidden
                        /* the third arrow would point off the end of the row
                           while the grid is three abreast */
                        className={`absolute right-0 top-0 hidden -translate-y-1/2 translate-x-1/2 font-mono text-mono-data text-ink-3 ${
                          i === 2 ? 'xl:block' : 'md:block'
                        }`}
                      >
                        →
                      </span>
                    )}
                    {/* a two-line floor so every caption starts on one baseline:
                        three of the six names wrap and three do not */}
                    <p className="font-serif text-display-4 text-ink md:mt-6 md:min-h-[2lh]">
                      {stop.name}
                    </p>
                    <p className="mt-2 font-sans text-caption text-ink-2">{stop.body}</p>
                    {stop.chips && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {stop.chips.map((chip) => (
                          <li
                            key={chip}
                            className={`rounded-full border px-2.5 py-[3px] font-mono text-label-micro uppercase ${TONE[stop.tone].chip}`}
                          >
                            {chip}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                </ol>
              </div>

              {/* the return: production outcomes go back into the model */}
              <div className="mt-8 md:mt-10 xl:grid xl:grid-cols-6">
                {/* at 1280 the rail starts under Kovida, where the outcomes land */}
                {/* col-start + col-end, never col-span: Tailwind's col-span
                    emits the `grid-column` shorthand, which resets the start */}
                <div className="xl:col-end-7 xl:col-start-2 xl:px-3">
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="font-mono text-mono-data text-mint md:hidden">
                      ↑
                    </span>
                    <span aria-hidden className="hidden font-mono text-mono-data text-mint md:inline">
                      ←
                    </span>
                    <span aria-hidden className="h-px flex-1 rounded-full bg-mint/35" />
                  </div>
                  <p className="mt-2 font-mono text-label-micro uppercase text-mint">
                    Real outcomes feed back
                  </p>
                </div>
              </div>

              {/* engineering candour, under the mechanism it belongs to */}
              <div className="mt-8 border-t border-gold/35 pt-4">
                <p className="font-mono text-label-micro uppercase text-gold">
                  Architecture stage: by design, rolled out per deployment
                </p>
              </div>
            </div>
          </Reveal>
        </Section>

        {/* ---- 4 · The component parts ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>Inside the model</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              Many models of the world, learned as one.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              The world of lending is too large for one function to capture. Kovida builds it from
              parts, each learned from the outcomes the runtime records, each sharpening the
              others.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPONENTS.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 0.07} className="h-full">
                <div className="glass lume flex h-full flex-col p-7 md:p-8">
                  <span
                    aria-hidden
                    className={`block h-[3px] w-12 rounded-full ${c.tint === 'mint' ? 'bg-mint/70' : 'bg-cyan/70'}`}
                  />
                  <h3 className="mt-6 font-serif text-display-4 text-ink">{c.name}</h3>
                  <p className="mt-3 flex-1 font-sans text-body text-ink-2">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 5 · The agent harness — what makes it safe ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
            <Reveal ground>
              <div>
                <Eyebrow>The agent harness</Eyebrow>
                <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
                  A world model you can let act on a live book.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  Agents work the whole stack: origination, a{' '}
                  <span className="text-ink">validated AI underwriter</span>, servicing and
                  collections. Every action is scored against the
                  model and then{' '}
                  <span className="text-mint">cleared by the compliance gate before it can fire</span>.
                  It carries the reasons it was approved, and its outcome feeds back so the model gets
                  truer.
                </p>
                <p className="mt-5 max-w-[52ch] font-sans text-body text-ink-2">
                  A model is only as good as its accuracy, so validation and learning are part of the
                  harness itself. Validated before it acts, explainable in its reasoning, corrected by
                  real outcomes: that is what makes an AI underwriter fit for regulated credit.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard className="p-8 md:p-10">
                <ul className="space-y-6">
                  {([
                    // key word per heading, coloured by the grammar:
                    // mint = validated/learned, cyan = thinking/reasoning, gold = the sovereign boundary
                    [<><span className="text-mint">Validated</span> before it acts</>, 'Every proposed action clears Krim-Nyāya, our pre-execution validator, against local law, policy and the institution’s risk limits before it can fire.'],
                    [<><span className="text-cyan">Explainable</span> by construction</>, 'Every decision carries a step-by-step reasoning trace, written to Krim-Ledger as it happens: append-only, tamper-evident, and assembled into the evidence an examiner asks for.'],
                    [<><span className="text-mint">Corrected</span> by outcomes</>, 'Krim-Learn, our learning loop, routes payment outcomes back into the model, so its accuracy improves the more lending it sees.'],
                    [<><span className="text-gold">Sovereign</span></>, 'It reasons, acts and improves entirely inside the institution’s own walls.'],
                  ] as const).map(([name, body], i) => (
                    <li key={i}>
                      <p className="font-serif text-display-4 leading-none text-ink">{name}</p>
                      <p className="mt-1.5 font-sans text-caption leading-relaxed text-ink-2">{body}</p>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- 6 · The learning loop — the detail under "Corrected by outcomes" ----
             `well` rather than per-block `ground`: the seven steps are bare copy
             on the research backdrop, and their captions are <p> inside <li>,
             which `krim-ground` would filter twice (HOUSE-STYLE §15). The well
             is the same idea at section scale, so nothing here carries both. */}
        <Section hairline well>
          <Reveal>
            <Eyebrow tone="mint">The learning loop</Eyebrow>
            <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
              Nothing learns on your customers.
            </h2>
            <p className="mt-6 max-w-[64ch] font-sans text-body-lg text-ink-2">
              Kovida gets truer from real outcomes, and so do the agents that plan against it.
              Improvement runs in seven steps.{' '}
              <span className="text-cyan">
                The two that change behaviour both happen in simulation
              </span>
              , and{' '}
              <span className="text-mint">
                a person signs the change before it exists anywhere real
              </span>
              .
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="mt-10 border-t border-soft">
              {LOOP.map((step) => (
                <li
                  key={step.n}
                  className={`grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-l-2 border-b-soft py-5 pl-5 md:grid-cols-[3rem_minmax(0,13rem)_minmax(0,1fr)] md:pl-6 ${
                    step.sim ? 'border-l-cyan/45 bg-cyan/5' : 'border-l-transparent'
                  }`}
                >
                  {step.sim && step.n === '03' && (
                    <p className="col-span-2 mb-3 font-mono text-label-micro uppercase text-cyan md:col-span-3">
                      Simulated in Kovida
                    </p>
                  )}
                  <span aria-hidden className="font-mono text-mono-data text-ink-3">
                    {step.n}
                  </span>
                  <p className="font-serif text-display-4 text-ink">{step.name}</p>
                  <p className="col-start-2 mt-1 font-sans text-body text-ink-2 md:col-start-3 md:mt-0">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>

            {/* 07 returns to 01 */}
            <div className="mt-6 flex items-center gap-3 pl-5 md:pl-6">
              <span aria-hidden className="font-mono text-mono-data text-ink-3">
                ↑
              </span>
              <span aria-hidden className="h-px w-16 rounded-full bg-ink-3/30" />
              <p className="font-mono text-label-micro uppercase text-ink-3">Repeat</p>
            </div>

            {/* the boundary the loop is built around */}
            <div className="mt-8 border-l-2 border-gold/60 bg-gold/5 py-4 pl-5 pr-5 md:pl-6 md:pr-6">
              <p className="font-mono text-mono-data text-ink">
                <span className="text-gold">Never:</span> agents rewriting themselves in
                production
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mt-10 max-w-[76ch] font-sans text-body text-ink-2">
              Inside{' '}
              <Link
                href="/krimos/kendra"
                className="text-mint underline decoration-mint/30 underline-offset-4 transition-colors hover:decoration-mint"
              >
                Kendra
              </Link>
              , two modules hold this up. <span className="text-ink">Krim-Fabric</span> keeps the
              state of your world: the rules, your policies, the pattern library.{' '}
              <span className="text-ink">Krim-Learn</span> reads every recorded outcome back into
              it. Between them they hold the state Kovida learns from.
            </p>
          </Reveal>
        </Section>

        {/* ---- 7 · The full stack it enables ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow tone="cyan">End to end</Eyebrow>
            <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
              One model, the whole of lending.
            </h2>
            <p className="mt-6 max-w-[64ch] font-sans text-body-lg text-ink-2">
              Origination, the AI underwriter, servicing and collections all reason against the same
              model, every action proven before it acts. That breaks the wall between the front and
              back of the book: collections data retrains origination, and a borrower’s underwriting
              file guides the recovery conversation later.{' '}
              <span className="text-mint">
                One shared intelligence keeps every decision accountable to the regulator, and
                creates room to serve more borrowers responsibly, where affordability and risk
                genuinely support it.
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <LifecycleExplorer />
          </Reveal>
        </Section>

        {/* ---- 8 · Close ---- */}
        <Section hairline>
          <Reveal>
            <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                The model that gets better the more lending it sees.
              </h2>
              <p className="mx-auto mt-5 max-w-[52ch] font-sans text-body text-ink-2">
                Built on Kendra, the runtime that validates every action and learns from every
                outcome.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/research/safe-agent-harness" variant="secondary">
                  See the agent harness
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
