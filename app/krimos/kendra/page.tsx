/**
 * /krimos/kendra — Kendra, the engine and the gate (the brain of KrimOS).
 * Named to match components/nav.ts and the deck; "runtime" stays in the body
 * prose, where it explains rather than labels (2026-12-02).
 * Built to the house standard: content-first, homepage glass, a real image,
 * no hand-built device graphics (HOUSE-STYLE §0, §7). Server component — no
 * client island. Shape: what it is (hero) → the two powers → the eight
 * modules → the autonomy modes and the controls under them → the ledger →
 * impact. Facts: docs/krim-content.md (Kendra · the eight runtime modules ·
 * Krim-Nyāya · Krim-Learn · Krim-Ledger · the three autonomy modes).
 *
 * The autonomy block is the landing place for /insights/the-autonomy-dial,
 * which tells readers "Kendra is where the gate, the operating modes and the
 * record live" (2026-12-16). Claim boundary for that block: the control
 * surface being independent of the agent is architecture-true and stated
 * plainly; "one click" and real-time halt of a live action are design spec and
 * are NOT written here. Keep it as shipped.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import LayerShell from '@/components/krimos/LayerShell'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Kendra — the engine and the gate',
  description:
    'Kendra is the runtime of KrimOS. Krim-Nyāya validates every action before it executes; Krim-Learn turns every recorded outcome into intelligence.',
  alternates: { canonical: 'https://www.krim.ai/krimos/kendra' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Kendra — the engine and the gate',
    description:
      'Kendra is the runtime of KrimOS. Krim-Nyāya validates every action before it executes; Krim-Learn turns every recorded outcome into intelligence.',
    url: 'https://www.krim.ai/krimos/kendra',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'KrimOS', item: 'https://www.krim.ai/krimos' },
    { '@type': 'ListItem', position: 3, name: 'Kendra', item: 'https://www.krim.ai/krimos/kendra' },
  ],
}

// The eight engineering modules of the runtime (docs/krim-content.md · the runtime modules).
const MODULES = [
  { name: 'Krim-Core', role: 'orchestration', body: 'Routes each task to the right co-worker and runs the workflow, whether sequential, parallel or hand-off, with retries and graceful fallbacks.' },
  { name: 'Krim-Karya', role: 'scheduling', body: 'Owns when work runs: recurring tasks, deferred actions, and time-window rules like contact hours and regulatory deadlines, so nothing fires before it is allowed to.' },
  { name: 'Krim-Fabric', role: 'knowledge', body: 'The regulatory rule set for each jurisdiction, each institution’s own policies, and the shared, anonymised pattern library.' },
  { name: 'Krim-Govern', role: 'policy', body: 'A seven-level hierarchy of law, regulator guidance and house rules, enforced per tenant and updated as the rules change.' },
  { name: 'Krim-Nyāya', role: 'validation', body: 'The pre-execution gate. 33 validators decide whether a proposed action is allowed to happen at all.' },
  { name: 'Krim-Learn', role: 'learning', body: 'Ten learning loops that read every recorded outcome and feed back what actually worked across the workforce.' },
  { name: 'Krim-Ledger', role: 'the record', body: 'Every action logged immutably and metered in the same pass, on one trail that serves both audit and billing.' },
  { name: 'Krim-Sense', role: 'telemetry', body: 'The metrics, logs, alerts and dashboards that show what is happening across the whole stack.' },
]

// The eight modules laid out as a lattice around a single core — the parts that
// compose into one runtime. 'core' is the centre cell of the 3×3 grid (lg+).
const LATTICE: Array<(typeof MODULES)[number] | 'core'> = [
  MODULES[0], MODULES[1], MODULES[2],
  MODULES[3], 'core', MODULES[4],
  MODULES[5], MODULES[6], MODULES[7],
]

/**
 * The three autonomy modes (docs/krim-content.md · "Three autonomy modes",
 * owner decks Dec 2026 — these replaced an older set of four).
 *
 * The order is the risk of the WORK, lowest first: routine volume runs on its
 * own, the cases that carry consequence stay with people. Colour follows the
 * house grammar, not identity — mint for work the record has earned, gold for
 * work held for a human, neutral for work that never leaves the team.
 *
 * Bodies are budgeted to 76–78 characters so the three cards hold the same
 * line count at every width they render three-abreast (HOUSE-STYLE §14).
 * The accent bar steps down 64 → 48 → 32px across the set, which is the only
 * thing encoding the ladder; heights and baselines are untouched by it.
 */
const MODES = [
  {
    name: 'Acts alone',
    note: 'Inside limits you set',
    bar: 'w-16 bg-mint/70',
    tone: 'text-mint',
    body: 'Everyday volume runs unattended, and every action still clears the same gate.',
  },
  {
    name: 'Proposes',
    note: 'Human approves',
    bar: 'w-12 bg-gold/70',
    tone: 'text-gold',
    body: 'The system puts the next step up with its reasoning, and a person approves it.',
  },
  {
    name: 'Reserved',
    note: 'People only',
    // ink-2, not ink-3: at the bottom ink tier beside two lit siblings the card
    // reads switched off rather than deliberately neutral.
    bar: 'w-8 bg-ink-2/50',
    tone: 'text-ink-2',
    body: 'Hardship, disputes and anything else you reserve: the system never acts here.',
  },
]

// The impact of running on Kendra — the punchy payoff. Claim-safe: validation, the
// record, the expected learning curve. No "guarantee", no absolutist promise.
// Facts: docs/krim-content.md · Krim-Nyāya / Krim-Ledger / Krim-Learn.
const IMPACTS: Array<{ lead: string; grad: string; tail: string; body: string }> = [
  {
    lead: 'Work that stayed manual can finally ',
    grad: 'run',
    tail: '.',
    body: 'Every action is validated before it executes, so work that was too risky to automate becomes work you can hand over and account for, step by step.',
  },
  {
    lead: 'An audit answered in ',
    grad: 'minutes',
    tail: '.',
    body: 'Every action and its reasoning seal to one immutable record, so the evidence an inspection asks for is already assembled.',
  },
  {
    lead: '',
    grad: 'Sharper',
    tail: ' the longer it runs.',
    body: 'Kendra reads its own outcomes and feeds back what worked, so the operation is measurably better by its second quarter and materially better by year two than at go-live.',
  },
]

export default function KendraPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <LayerShell slug="kendra">
        {/* ---- Hero: what it is ---- */}
        <Section className="!pt-10">
          <div className="mx-auto max-w-[820px] text-center">
            <Reveal ground>
              <Eyebrow>The engine and the gate</Eyebrow>
              <h1 className="mt-4 font-serif text-display-hero text-ink">
                <span className="block">The <span className="text-grad-carved">brain</span> your</span>
                <span className="block">co-workers think in.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[44ch] font-sans text-body-lg text-ink-2">
                Every action <span className="text-mint">validated before it fires</span>, and
                sharper with every outcome it records.
              </p>
            </Reveal>
          </div>
        </Section>

        {/* ---- The two powers ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>What Kendra is</Eyebrow>
            <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
              Validated before it acts. Smarter after it acts.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              Kendra is the runtime of KrimOS, the brain every co-worker reasons in. Two powers live
              inside it, and each makes the other possible: one keeps the system safe to run, the
              other makes it worth running for years.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Reveal>
              <div className="glass lume h-full p-8 md:p-9">
                <span aria-hidden className="block h-[3px] w-12 rounded-full bg-cyan/70" />
                <p className="mt-6 font-mono text-eyebrow uppercase text-cyan">Krim-Nyāya</p>
                <h3 className="mt-3 font-serif text-display-4 text-ink">
                  Nothing runs until it clears the gate.
                </h3>
                <p className="mt-4 font-sans text-body text-ink-2">
                  Before any action fires, it clears Krim-Nyāya: 33 validators that decide, in formal
                  logic, whether it is allowed at all. The few that don’t pass go straight to a
                  person, with the rule that stopped them in plain words.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="glass lume h-full p-8 md:p-9">
                <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                <p className="mt-6 font-mono text-eyebrow uppercase text-mint">Krim-Learn</p>
                <h3 className="mt-3 font-serif text-display-4 text-ink">
                  Every recorded outcome makes the next one sharper.
                </h3>
                <p className="mt-4 font-sans text-body text-ink-2">
                  Every action and its result land on one record, so Krim-Learn sees what actually
                  worked and feeds it back through ten learning loops. Only patterns that prove out
                  are shared, always anonymised and opt-out.
                </p>
              </div>
            </Reveal>
          </div>

          {/* The learning playground — the governance on top of Krim-Learn.
              The decks draw it as a side panel beside the stack, never as a
              layer in it, so it sits under the Krim-Learn card as a quiet
              nested surface (md:col-start-2) rather than as a fourth peer or a
              section of its own. Kept out of the two-card grid so neither card
              pays for its height (HOUSE-STYLE §14, the ringer cell). */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Reveal delay={0.08} className="md:col-start-2">
              <div className="glass-quiet h-full rounded-lg p-7 md:p-8">
                <span aria-hidden className="block h-[3px] w-12 rounded-full bg-gold/70" />
                {/* Same card grammar as its two siblings above: the mono label
                    carries the NAME, the serif title carries the claim. */}
                <p className="mt-6 font-mono text-label-micro uppercase text-gold">
                  The learning playground
                </p>
                <h3 className="mt-3 font-serif text-display-4 text-ink">
                  Nothing improves until a person approves it.
                </h3>
                <p className="mt-3 font-sans text-body-sm leading-relaxed text-ink-2">
                  What the system learns goes to a playground first.{' '}
                  <span className="text-ink">A person reviews the change, approves it</span>, and
                  only then does it reach the floor.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <GlassCard accent className="mt-5 p-7 md:px-10 md:py-8">
              <div className="grid items-center gap-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.45fr)] md:gap-12">
                <p className="font-serif text-display-2 leading-tight text-ink">
                  The AI your regulator can read.
                </p>
                <p className="font-sans text-body text-ink-2">
                  The validation that keeps every action accountable is the same complete record
                  the system learns from, so proof and improvement come from one place.
                </p>
              </div>
            </GlassCard>
          </Reveal>
        </Section>

        {/* ---- Inside the runtime — the eight modules around one core ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow tone="dim">Inside the runtime</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              Many engines, one mind.
            </h2>
            <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
              Validation, learning, scheduling, policy and the record each do one job, and Kendra
              composes them into the single runtime your co-workers think in.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LATTICE.map((cell, i) =>
              cell === 'core' ? (
                // the centre of the lattice — the parts compose into one runtime
                <Reveal key="core" delay={0.07}>
                  <div className="glass glass-cyan relative flex h-full min-h-[210px] flex-col items-center overflow-hidden rounded-lg p-7 text-center">
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0"
                      style={{ background: 'radial-gradient(60% 60% at 50% 50%, rgb(var(--c-cyan) / 0.16) 0%, rgb(var(--c-cyan) / 0) 70%)' }}
                    />
                    <p className="relative font-serif text-[2rem] leading-none text-ink">Kendra</p>
                    <p className="relative mt-3 font-mono text-label-micro uppercase tracking-[0.2em] text-cyan/80">
                      One runtime
                    </p>
                  </div>
                </Reveal>
              ) : (
                <Reveal key={cell.name} delay={(i % 3) * 0.07}>
                  <div className="glass lume flex h-full min-h-[210px] flex-col p-7">
                    <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                    <div className="mt-6 flex items-baseline gap-2.5">
                      <h3 className="font-serif text-display-4 leading-none text-ink">{cell.name}</h3>
                      <span className="font-mono text-label-micro uppercase tracking-[0.14em] text-ink-3">
                        {cell.role}
                      </span>
                    </div>
                    <p className="mt-3 flex-1 font-sans text-[14px] leading-relaxed text-ink-2">
                      {cell.body}
                    </p>
                  </div>
                </Reveal>
              )
            )}
          </div>

          {/* The two knowledge modules read as a pair: the owner's catalogue
              claim, which appeared nowhere on the site before. Kovida is named
              in full on first mention (memory: "Kovida, the world lending
              model"), and links to the research page that holds it. */}
          <Reveal delay={0.1} ground>
            <p className="mt-6 max-w-[64ch] font-sans text-caption text-ink-3">
              Together, <span className="text-ink-2">Krim-Fabric</span> and{' '}
              <span className="text-ink-2">Krim-Learn</span> hold the state that{' '}
              <Link
                href="/research/world-lending-model"
                className="text-ink-2 underline decoration-ink-3/50 underline-offset-4 transition-colors hover:text-mint"
              >
                Kovida
              </Link>
              , the world lending model, learns from. Architecture stage today.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 flex justify-center">
              <CTA href="/architecture" variant="secondary">
                See the full architecture
              </CTA>
            </div>
          </Reveal>
        </Section>

        {/* ---- Autonomy — the three modes, and the controls that sit under all
                of them. The axis is the risk of the work, not the risk of the
                mode, which is what makes autonomy the boring end. ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>Autonomy</Eyebrow>
            <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
              Routine work runs itself. The rest waits for you.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              You set the mode{' '}
              <span className="text-ink">per workflow, per segment or per risk band</span>, and
              change it without an engineering ticket. The cases that carry consequence{' '}
              <span className="text-gold">wait for a person</span>. A workflow moves up only when{' '}
              <span className="text-mint">outcomes on your own book have earned it</span>.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {MODES.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08} className="h-full">
                <div className="glass lume flex h-full flex-col p-7 md:p-8">
                  <span aria-hidden className={`block h-[3px] rounded-full ${m.bar}`} />
                  <h3 className="mt-6 font-serif text-display-4 text-ink">{m.name}</h3>
                  <p className={`mt-2 font-mono text-label-micro uppercase ${m.tone}`}>
                    {m.note}
                  </p>
                  <p className="mt-4 font-sans text-body-sm leading-relaxed text-ink-2">{m.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* The control bar: one full-width surface beneath all three modes.
              Wording is claim-bounded — see the file docblock. */}
          <Reveal delay={0.06}>
            <GlassCard className="mt-5 p-7 md:px-10 md:py-8">
              <span aria-hidden className="block h-[3px] w-full rounded-full bg-gold/50" />
              <div className="mt-7 grid items-start gap-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.45fr)] md:gap-12">
                <div>
                  <p className="font-mono text-eyebrow uppercase text-gold">At any time</p>
                  <p className="mt-3 font-serif text-display-2 text-ink">
                    Your people stay in command.
                  </p>
                </div>
                <div>
                  <p className="font-sans text-body text-ink-2">
                    <span className="text-ink">Override, suspend and audit</span> sit with your
                    team, independent of the agent: review queues with role-based approval, and{' '}
                    <span className="text-ink">nothing resumes without a person</span>.
                  </p>
                  <p className="mt-4 font-sans text-caption text-ink-3">
                    You set the tiers: authority, limits and escalation.
                  </p>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex justify-center">
              <Link
                href="/insights/the-autonomy-dial"
                className="inline-flex min-h-11 items-center gap-2 font-sans text-body-sm text-ink underline decoration-ink-3/40 underline-offset-4 transition-colors hover:text-mint"
              >
                <span>How a workflow earns its way up</span>
                <span aria-hidden className="text-mint">→</span>
              </Link>
            </div>
          </Reveal>
        </Section>

        {/* ---- The ledger ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal ground>
              <div>
                <Eyebrow>The record</Eyebrow>
                <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                  Every action and its reasoning, on one record.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  Krim-Ledger streams every action, decision, output and validation to an immutable,
                  cryptographically sealed trail, and meters it in the same pass, in Krim Work
                  Units. Because the evidence is complete by construction, an inspection response
                  that took a compliance team three days is generated in minutes.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard className="p-8 md:p-10">
                <p className="font-serif text-display-4 text-ink">
                  One trail, read three ways.
                </p>
                <ul className="mt-6 space-y-4">
                  {[
                    ['Evidence', 'text-mint', 'The audit trail a regulator can replay: what happened, why, and under which rule.'],
                    ['Intelligence', 'text-cyan', 'The same record Krim-Learn learns from, proof and improvement from one source.'],
                    ['Meter', 'text-gold', 'Every action measured in Krim Work Units, a clear view of what the operation costs.'],
                  ].map(([name, tone, body]) => (
                    <li key={name}>
                      <p className={`font-serif text-display-4 leading-none ${tone}`}>{name}</p>
                      <p className="mt-1.5 font-sans text-caption leading-relaxed text-ink-2">{body}</p>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- Impact — the punchy payoff: what running on Kendra changes ---- */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>The impact</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                The part that lets AI <span className="text-grad">act</span> in a bank.
              </h2>
              <p className="mx-auto mt-6 max-w-[52ch] font-sans text-body-lg text-ink-2">
                Validation, the record and learning are why KrimOS can run the operation,
                inside your own walls, with your people in command.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {IMPACTS.map((im, i) => (
              <Reveal key={im.grad} delay={(i % 3) * 0.08} className="h-full">
                <div className="glass lume relative flex h-full flex-col rounded-lg p-8 md:p-9">
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint" />
                  {/* The two-line floor here was papering over an unstretched
                      wrapper: the card is flex-col h-full with a flex-1 body, so
                      once Reveal has a height the body absorbs the slack and the
                      bottom edge is even without padding the headings out. */}
                  <h3 className="mt-7 font-serif text-[clamp(1.45rem,2.5vw,1.95rem)] leading-[1.16] text-ink">
                    {im.lead}
                    <span className="text-grad">{im.grad}</span>
                    {im.tail}
                  </h3>
                  <p className="mt-4 max-w-[68ch] flex-1 font-sans text-body leading-relaxed text-ink-2">
                    {im.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}>
            <div className="mt-12 flex justify-center">
              <CTA href="/epistemic-ai" variant="secondary">
                Read about Epistemic AI
              </CTA>
            </div>
          </Reveal>
        </Section>
      </LayerShell>
    </>
  )
}
