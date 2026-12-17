/**
 * /architecture — the engineer-facing page (GEO-strong, standalone shell).
 * Answer-first: the whole lending stack, or a layer on yours — run it all on
 * KrimOS, or keep your systems and let it layer on top. Then the runtime (eight
 * Kendra modules), intelligence and telecom (Karika inference, Kevat voice), the
 * substrate (memory, durable orchestration, the shared domain model), the
 * integration fabric, and one architecture, sovereign in every market. Glass +
 * type only, no devices.
 * Facts: docs/krim-content.md (Inside Kendra · technical depth · integration fabric).
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import CinematicBand from '@/components/CinematicBand'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Architecture',
  description:
    'How KrimOS is built: eight runtime modules, a durable substrate, and integrations across bureaus, KYC, payments and e-sign — run it end to end, or layer it onto the systems you keep.',
  alternates: { canonical: 'https://www.krim.ai/architecture' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Architecture — KrimOS',
    description:
      'How KrimOS is built: a complete operating system for lending you can run end to end, or layer onto the systems you keep. Eight Kendra runtime modules (Core, Karya, Fabric, Govern, Nyāya, Learn, Ledger, Sense), a shared substrate of memory tiers, durable orchestration and a 15-entity domain model, direct integrations across credit bureaus, account aggregators, KYC, payments, NACH and e-sign, and one architecture that runs sovereign in every market.',
    url: 'https://www.krim.ai/architecture',
  },
}

const DEMO_HREF = '/contact'

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Architecture', item: 'https://www.krim.ai/architecture' },
  ],
}

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does KrimOS replace our core banking, LOS or CRM?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Your choice. KrimOS is a complete lending stack of its own — origination, underwriting, servicing and collections — so you can run the operation on it end to end. Or keep the systems you have as the record of truth and bring their data in by secure SFTP or file upload; KrimOS runs the work on top and every action it takes clears the gate before it executes, so you can start with nothing to tear out and run as much on KrimOS as you choose.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does KrimOS connect to our existing stack?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Through direct integrations with the services a credit workflow actually touches: credit bureaus, account aggregators, DigiLocker and KYC, payments and NACH, e-sign, and CRM. Your own bureau, PAN and Aadhaar APIs can be configured per organisation, going live only once a second person approves that exact configuration. Bulk data arrives by secure SFTP or file upload, with typed feeds for borrower, repayment, contact and prospect files. It is event-driven (webhooks and streaming) where a service emits changes, with typed SFTP feeds on your schedule for everything that does not.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the same architecture run in every market?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. One architecture runs in every market; only Krim-Fabric’s per-jurisdiction rule set changes. Each region runs sovereign within its own perimeter, and a lender adopting KrimOS in any market inherits the same runtime, audit trail and governance with the jurisdiction’s law already encoded.',
      },
    },
  ],
}

// The eight Kendra runtime modules. `role`/`body` is the technical job; `impact` is
// why that part is useful to the institution. Facts: docs/krim-content.md · Inside Kendra.
// `impact` stays claim-safe — validation, the record and the learning curve framed as
// benefits, never a "guarantee" or an absolutist promise.
const MODULES = [
  {
    name: 'Krim-Core',
    role: 'Orchestration',
    body: 'Routes each request to the right co-worker and drives the workflow to completion, with retries, fallbacks and hand-back to a person built in.',
    impact: 'Work lands with the right co-worker and runs to the end, even when a system drops mid-flow.',
  },
  {
    name: 'Krim-Karya',
    role: 'Scheduler',
    body: 'Owns when work runs: timed tasks, deadlines and contact-hour windows, so every action fires only when it’s allowed.',
    impact: 'Nothing fires outside contact hours or ahead of a deadline, with no one watching the clock.',
  },
  {
    name: 'Krim-Fabric',
    role: 'Knowledge base',
    body: 'Each market’s rules, your own policies and the shared pattern library, in one place every co-worker reads from.',
    impact: 'Every co-worker reads one current rulebook, so the floor never acts on a stale copy.',
  },
  {
    name: 'Krim-Govern',
    role: 'Policy engine',
    body: 'A seven-level policy hierarchy of law, regulator guidance, house rules and guardrails, enforced per tenant.',
    impact: 'When a rule changes, every co-worker inherits it at once, with no release cycle in between.',
  },
  {
    name: 'Krim-Nyāya',
    role: 'Validator',
    body: 'A pre-execution pipeline of 33 validators that gates every action before it fires.',
    impact: 'An action that can’t clear policy is stopped before it fires, and sent to a person with the rule that caught it.',
  },
  {
    name: 'Krim-Learn',
    role: 'Learning',
    body: 'Ten learning loops that turn recorded outcomes into sharper decisions across the workforce.',
    impact: 'The operation reads its own outcomes, so it is materially better by year two than at go-live.',
  },
  {
    name: 'Krim-Ledger',
    role: 'Metered record',
    body: 'Logs every action immutably and meters it in Krim Work Units, serving audit and billing from one source.',
    impact: 'Every action is provable from one record, so an inspection answer is assembled in minutes.',
  },
  {
    name: 'Krim-Sense',
    role: 'Telemetry',
    body: 'Metrics, logs and alerts across the stack, feeding the Kupa Desk dashboards and monitoring.',
    impact: 'A stall, a spike or a drift surfaces while you can still act on it.',
  },
]

// Intelligence and telecom — the layer that actually serves the models. Karika is
// the inference engine; Kevat is the voice layer. Entity definitions: docs/geo-kit.md
// §3 and public/llms.txt, both of which deep-link #intelligence-and-telecom.
// Cyan, not mint: inference is the thinking, and nothing here is a validated-gate
// claim. `accent` takes the full row as the section's lead statement, so the two
// cards beneath it are the only pair rendered at equal height.
// BODY BUDGET (§14): the pair is 140–150 chars, which holds 3 lines across the
// whole lg band. The accent card is alone in its row and is exempt.
const INTELLIGENCE = [
  {
    kicker: 'Inference',
    title: 'Karika runs every workload',
    body: (
      <>
        The borrower&rsquo;s conversation, the work your staff hand off, the browser a co-worker
        drives, the creative a campaign needs.{' '}
        <span className="text-cyan">One inference engine</span> behind all of it, so there is one
        thing to size, secure and audit.
      </>
    ),
    accent: true,
  },
  {
    // Not "Model weights": the kicker orients, it doesn't repeat the title.
    // "when", not "the moment" — on a page arguing pre-execution validation,
    // immediacy reads to a risk officer as models changing before anyone revalidates.
    kicker: 'Sovereignty',
    title: 'You choose the weights',
    body: (
      <>
        Open-weight models, chosen per deployment and swapped when a better one lands. That is why{' '}
        <span className="text-ink">no foreign API</span> sits in the loop.
      </>
    ),
    accent: false,
  },
  {
    kicker: 'Voice',
    title: 'Kevat puts people on the line',
    body: (
      <>
        It places and takes calls, and bridges your staff and your customers on one line. When the
        conversation changes hands, <span className="text-ink">the record follows</span>.
      </>
    ),
    accent: false,
  },
]

// What that layer stands on. A hairline strip, not a fourth card set.
// Phrased so it doesn't read as "cloud = pilot, data centre = the only full
// deployment" — §7's FAQ already offers three deployment modes, Managed SaaS included.
// BODY BUDGET: 41-43 chars each. The three cells render at equal height, so an
// odd one out would rag; at ~230px (md) they are all two lines, at 1440 all one.
// Only one of the three takes the ", where X" frame, or the strip scans as a template.
const RUNS_ON = [
  { label: 'SIP trunks', body: 'Your telecom carriers, connected directly.' },
  { label: 'GPU cloud', body: 'Dedicated per client, right from the pilot.' },
  { label: 'Your data centre', body: 'Air-gapped, where a full deployment lands.' },
]

// The shared substrate beneath the modules (docs/krim-content.md · technical depth).
const SUBSTRATE = [
  {
    title: 'Shared memory',
    body: (
      <>
        Four tiers (<span className="text-ink">working, short-term, long-term, episodic</span>),
        shared across the whole workforce, so a pattern one co-worker learns is available to all
        of them at once, with no retraining and no hand-off.
      </>
    ),
  },
  {
    title: 'Durable orchestration',
    body: (
      <>
        Long-running workflows run on Temporal-class orchestration in Krim-Core,{' '}
        <span className="text-ink">durable across crashes and deploys</span>. Automatic retries,
        rollbacks and deterministic replay, so an incident can be walked back in order.
      </>
    ),
  },
  {
    title: 'Shared domain model',
    body: (
      <>
        One model of <span className="text-ink">15 core entities</span>: Tenant, Account,
        Borrower, Loan, Interaction, Decision, PaymentPlan, Policy, ComplianceEvent, AuditLog and
        more. It is the common language every co-worker reads from and writes to.
      </>
    ),
  },
]

export default function ArchitecturePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <SiteHeader />
      <main className="relative z-10">
        {/* ---- 1 · Hero: answer-first — the whole stack, or a layer on yours ---- */}
        <Section className="!pt-24 !pb-24 min-h-[85vh] flex items-center [&>div]:w-full">
          <div className="mx-auto max-w-[820px] text-center">
            <Reveal ground>
              <Eyebrow>Architecture</Eyebrow>
              <h1 className="mt-5 font-serif text-display-hero text-ink">
                <span className="text-grad-carved">One runtime</span>, under every action.
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Run the <span className="text-ink">whole lending stack on KrimOS</span>, or layer it
                onto the systems you keep — origination to collections, every action validated.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/krimos/kendra" variant="secondary">
                  See how validation works
                </CTA>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ---- Cinematic band: the runtime under the whole operation ---- */}
        <CinematicBand
          src="/images/cinematic/architecture-lattice.webp"
          alt="An endless teal lattice of interconnected nodes, the runtime under a whole lending operation."
          objectPosition="50% 50%"
          tint="cyan"
          eyebrow="The runtime"
          caption="Run the whole stack, or layer onto yours."
        />

        {/* ---- 2 · The runtime — the eight Kendra modules ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>Inside the runtime</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              Every module does one job, and only one.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              The runtime layer is named <span className="text-ink">Kendra</span>, realised as
              eight engineering modules. Together they are why validated AI can act in regulated
              work.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MODULES.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 0.08}>
                <div className="glass lume flex h-full flex-col p-7">
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                  <p className="mt-6 font-mono text-label-micro uppercase tracking-[0.18em] text-ink-3">
                    {m.role}
                  </p>
                  <h3 className="mt-2 font-serif text-display-4 text-ink">{m.name}</h3>
                  <p className="mb-6 mt-3 font-sans text-body text-ink-2">{m.body}</p>
                  <div className="mt-auto border-t border-soft pt-5">
                    <p className="font-mono text-label-micro uppercase tracking-[0.18em] text-mint/80">
                      Why it matters
                    </p>
                    <p className="mt-2 font-sans text-[14px] leading-relaxed text-ink">{m.impact}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 3 · Intelligence and telecom — what actually serves the models ----
            The page already claims "no foreign API in the loop"; this is the answer
            behind it. Karika is what serves the models, open weights are WHY nothing
            has to leave, and Kevat is the voice layer (Krim's own streaming stack,
            which "telephony" as a connector category under-claimed). Anchored for
            the two stack rows that link to /architecture#intelligence-and-telecom.
            Paragraph cards, so lg: not md:, per HOUSE-STYLE §14. The accent card
            takes the full row and the other two run 2-up: a shape the substrate
            trio below doesn't have, and one that survives the light theme, where
            glass-cyan's 0.075 wash is nearly invisible. The runs-on strip is a
            hairline list, not a fourth card set — the page already carries three.
            The lead stays positioning-only; the cards do the naming, or the reader
            gets the whole section twice. */}
        <Section id="intelligence-and-telecom" hairline>
          <Reveal ground>
            <Eyebrow>Intelligence and telecom</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              The models run where your data already lives.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              {/* This anchor is what public/llms.txt and geo-kit.md publish as the
                  definition of both entities, so the lead has to NAME them, not just
                  position the layer. "Voice layer", not "telephony": the strip below
                  says the carriers are the lender's, and geo-kit uses the same term. */}
              Krim runs its own inference and its own voice layer: Karika serves the models, Kevat
              carries the calls. The weights are{' '}
              <span className="text-ink">open and swappable</span>, so the thinking and the call
              both <span className="text-ink">stay inside your perimeter</span>. Decision and action
              models are taking shape on the same engine, an active area of research.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {INTELLIGENCE.map((c, i) => (
              <Reveal
                key={c.title}
                delay={i * 0.08}
                className={`h-full ${c.accent ? 'lg:col-span-2' : ''}`}
              >
                <div className={`glass lume h-full p-7 md:p-8 ${c.accent ? 'glass-cyan' : ''}`}>
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-cyan/70" />
                  <p className="mt-6 font-mono text-label-micro uppercase text-ink-3">{c.kicker}</p>
                  {/* The accent card is full-row at lg, so its title and body sit
                      side by side. Capping the body at the measure alone would leave
                      ~40% of a 1140px panel empty. Below lg it stacks like the pair. */}
                  <div
                    className={
                      c.accent
                        ? 'grid gap-x-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'
                        : undefined
                    }
                  >
                    <h3 className="mt-2 font-serif text-display-4 text-ink">{c.title}</h3>
                    <p
                      className={`max-w-measure font-sans text-body text-ink-2 ${
                        c.accent ? 'mt-3 lg:mt-2' : 'mt-3'
                      }`}
                    >
                      {c.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.24} ground>
            <div className="mt-16">
              <p className="font-mono text-label-micro uppercase text-ink-3">This layer runs on</p>
              <ul
                role="list"
                className="mt-5 grid border-t border-soft divide-y divide-soft md:grid-cols-3 md:divide-x md:divide-y-0"
              >
                {RUNS_ON.map((r) => (
                  <li key={r.label} className="py-5 md:px-7 md:first:pl-0 md:last:pr-0">
                    <p className="font-mono text-label-micro uppercase text-ink">{r.label}</p>
                    <p className="mt-3 font-sans text-body-sm leading-relaxed text-ink-2">
                      {r.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>

        {/* ---- 4 · The substrate — memory, orchestration, the domain model ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>The substrate</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              What the co-workers stand on.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              Beneath the modules sits a shared substrate: the memory the workforce thinks with, the
              orchestration that keeps long work durable, and the single domain model they all speak.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {SUBSTRATE.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="glass lume h-full p-7 md:p-8">
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-cyan/70" />
                  <h3 className="mt-6 font-serif text-display-4 text-ink">{s.title}</h3>
                  <p className="mt-3 max-w-[68ch] font-sans text-body text-ink-2">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 5 · The integration fabric — what KrimOS reads, and what clears the gate on the way out.
                 NOTE: there is NO write path to a lender's core / LOS / LMS. Never say "writes back
                 to your systems". Outbound goes to borrowers, payment rails, e-sign and CRM. ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal ground>
              <div>
                <Eyebrow>The integration fabric</Eyebrow>
                <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                  Run the whole operation on it. Or run it on top of what you keep.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  <span className="text-ink">Direct integrations</span> cover the ground a credit
                  workflow actually touches: credit bureaus, account aggregators, DigiLocker and
                  KYC, payments and NACH, e-sign, and CRM. Your own bureau, PAN and Aadhaar APIs can
                  be configured per organisation, and go live only once{' '}
                  <span className="text-mint">a second person approves that exact configuration</span>.
                  Bulk data arrives by secure SFTP or file upload, with typed feeds for borrower,
                  repayment, contact and prospect files.
                </p>
                <p className="mt-5 max-w-[52ch] font-sans text-body text-ink-2">
                  When you keep your existing systems, they stay the record of truth and{' '}
                  <span className="text-mint">every action KrimOS takes clears the gate before it
                  executes</span>, with the full record exported back to you. When KrimOS is the
                  stack, the same gate holds and the record of truth is its own immutable ledger.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard className="p-8 md:p-10">
                {/* "Two paths in" until 2026-12-02: it miscounted a three-item
                    list (the mint item is the rule on the way OUT, not a path in,
                    which is why it carries a different dot colour) and it used a
                    count as a heading. "How it connects" covers all three. */}
                <p className="font-mono text-label-micro uppercase tracking-[0.18em] text-ink-3">
                  How it connects
                </p>
                <ul className="mt-6 space-y-5 font-sans text-body text-ink-2">
                  <li className="flex items-baseline gap-3">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-1.5 rounded-full bg-cyan" />
                    <span>
                      <span className="text-ink">Event + stream</span>: webhooks and streaming for
                      systems that emit changes in real time.
                    </span>
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-1.5 rounded-full bg-cyan" />
                    <span>
                      <span className="text-ink">Scheduled + file</span>: typed borrower, repayment,
                      contact and prospect feeds by secure SFTP, on your schedule, for everything
                      that doesn&rsquo;t emit events.
                    </span>
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-1.5 rounded-full bg-cyan" />
                    <span>
                      <span className="text-ink">Your accounts, not ours</span>: your own CRM, SMS,
                      WhatsApp and collections gateway, resolved per organisation with credentials
                      encrypted at rest. An incomplete credential set{' '}
                      <span className="text-mint">fails closed</span>, so borrower data is never
                      pushed to a half-configured endpoint.
                    </span>
                  </li>
                  <li className="flex items-baseline gap-3">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-1.5 rounded-full bg-mint" />
                    <span>
                      <span className="text-mint">Validated on the way out</span>: no action
                      reaches a borrower, a payment rail or a counterparty until it has cleared
                      the gate, and the decision and its reasons sit in the ledger.
                    </span>
                  </li>
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- 6 · One architecture, every market ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>One architecture, every geography</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              The same runtime, sovereign in every market.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              KrimOS runs the same architecture in every market it serves.{' '}
              <span className="text-ink">Only Krim-Fabric&rsquo;s rule set changes</span>. Each
              region runs self-contained behind its own walls, the local law already loaded, so one
              runtime, audit trail and governance carry from market to market unchanged.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <CTA href="/trust" variant="secondary">
                See the frameworks encoded per market
              </CTA>
            </div>
          </Reveal>
        </Section>

        {/* ---- 7 · FAQ — real Q&As. Every question in faqLd MUST have a visible card here:
                 Google requires FAQPage markup to be visible on-page. ---- */}
        <Section hairline>
          <div className="mx-auto max-w-[820px]">
            <Reveal ground>
              <Eyebrow>Common questions</Eyebrow>
              <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
                What engineers ask first.
              </h2>
            </Reveal>
            <div className="mt-10 space-y-5">
              {[
                {
                  q: 'Does KrimOS replace our core banking, LOS or CRM?',
                  a: (
                    <>
                      Your choice. KrimOS is a complete lending stack of its own, covering
                      origination, underwriting, servicing and collections, so you can run the
                      operation on it end to end. Or keep the systems you have as the record of
                      truth and bring their data in by secure SFTP; KrimOS runs the work on top and{' '}
                      <span className="text-mint">every action clears the gate before it executes</span>,
                      so you can start with <span className="text-ink">nothing to tear out</span> and
                      run as much on KrimOS as you choose.
                    </>
                  ),
                },
                {
                  q: 'How does KrimOS connect to our existing stack?',
                  a: (
                    <>
                      Through direct integrations with the services a credit workflow actually
                      touches: credit bureaus, account aggregators, DigiLocker and KYC, payments
                      and NACH, e-sign, and CRM. Your own bureau, PAN and Aadhaar APIs can be
                      configured per organisation, going live only once{' '}
                      <span className="text-mint">a second person approves that exact
                      configuration</span>. Bulk data arrives by secure SFTP, with typed feeds for
                      borrower, repayment, contact and prospect files.
                    </>
                  ),
                },
                {
                  q: 'Does the same architecture run in every market?',
                  a: (
                    <>
                      Yes. One architecture runs in every market, and only{' '}
                      <span className="text-ink">Krim-Fabric&rsquo;s per-jurisdiction rule set</span>{' '}
                      changes. Each region runs sovereign inside its own perimeter, so a lender
                      adopting KrimOS in any market inherits the same runtime, the same audit trail
                      and the same governance, with{' '}
                      <span className="text-mint">that jurisdiction&rsquo;s law already encoded</span>.
                    </>
                  ),
                },
                {
                  q: 'Where does our data actually sit?',
                  a: (
                    <>
                      Inside your perimeter, by default. Customer data, model weights, orchestration and telemetry
                      stay within the institution, with{' '}
                      <span className="text-mint">no foreign API in the loop</span> and encryption at
                      rest and in transit under keys you hold.
                    </>
                  ),
                },
                {
                  q: 'Can it run entirely in our own data centre?',
                  a: (
                    <>
                      Yes. Sovereign on-prem runs the full stack inside your data centre and nothing
                      leaves. Hybrid keeps data and inference on-prem with orchestration from Krim
                      cloud and updates from Krim cloud, and Managed SaaS runs in{' '}
                      <span className="text-ink">your preferred sovereign cloud region</span>. Same
                      architecture in all three.
                    </>
                  ),
                },
              ].map((item, i) => (
                <Reveal key={item.q} delay={i * 0.06}>
                  <div className="glass p-7 md:p-8">
                    <h3 className="font-serif text-display-4 text-ink">{item.q}</h3>
                    <p className="mt-3 font-sans text-body text-ink-2">{item.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* ---- 8 · Close ---- */}
        <Section hairline>
          <Reveal>
            <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                See it slot into your architecture.
              </h2>
              <p className="mx-auto mt-5 max-w-[50ch] font-sans text-body text-ink-2">
                A technical deep-dive covers architecture, security and integration, then a
                scoped pilot follows on ring-fenced data.
              </p>
              <div className="mt-9 flex justify-center">
                <CTA href="/krimos" variant="secondary">
                  Explore KrimOS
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
