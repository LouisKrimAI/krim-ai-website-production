/**
 * /krimos/kula — Kula & Kupa Desk, the staff surface of KrimOS. TWO THINGS:
 * Kula is the twin a staff member talks to; Kupa Desk is the browser workspace
 * it lives inside (owner decks, Dec 2026 — this supersedes the 2026-10-01
 * retirement of the Kupa name). /krimos/kupa still redirects here, which is
 * correct: this page covers both. Never let one name do the other's job.
 * Shape: hero → the pair, named (Kula · Kupa Desk) → Kula: Ask → Suggest →
 * Act → Learn → a twin for every role → Kupa Desk: See · Set · Step in ·
 * Prove → the Kupa Desk dashboards → the work in every seat → close.
 * Kula is the TWIN — never the mind. Neither bypasses human sign-off.
 * Facts: docs/krim-content.md. Invent nothing.
 */

import type { Metadata } from 'next'
import LayerShell from '@/components/krimos/LayerShell'
import DashboardExplorer from '@/components/krimos/DashboardExplorer'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, GlassCard } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Kula & Kupa Desk — for your teams',
  description:
    'Ask Kula in plain language and the governed plan comes back. Kupa Desk is the workspace it lives in: see every action, set the rules, step in, and prove what happened.',
  alternates: { canonical: 'https://www.krim.ai/krimos/kula' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Kula & Kupa Desk — for your teams',
    description:
      'Ask Kula in plain language and the governed plan comes back. Kupa Desk is the workspace it lives in: see every action, set the rules, step in, and prove what happened.',
    url: 'https://www.krim.ai/krimos/kula',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'KrimOS', item: 'https://www.krim.ai/krimos' },
    { '@type': 'ListItem', position: 3, name: 'Kula & Kupa Desk', item: 'https://www.krim.ai/krimos/kula' },
  ],
}

// The two jobs one seat does, named as verbs — the grammar the rest of the
// page runs on (Ask → Suggest → Act → Learn; See · Set · Step in · Prove).
const FACETS = [
  {
    name: 'Kula',
    tag: 'The twin you talk to',
    body: 'You describe the outcome you want, in plain language. Kula turns it into a plan for your team to approve.',
  },
  {
    name: 'Kupa Desk',
    tag: 'Where your staff work',
    body: 'Credit, collections, the contact centre, finance, compliance and risk behind one login — with the controls in your hands.',
  },
]

// Ask → Suggest → Act → Learn — the four beats of how a request becomes governed
// work (docs/krim-content.md · Kula). The human is never skipped.
const FLOW = [
  {
    step: 'Ask',
    title: 'You write what you want.',
    body: 'In plain language: “bring down missed payments in the first month next quarter.” No query language, no ticket to a build team.',
  },
  {
    step: 'Suggest',
    title: 'It comes back as a full plan.',
    body: 'The segments, the flows, the co-workers to run them, and the policy that applies to each. All of it in seconds, no build cycle.',
  },
  {
    step: 'Act',
    title: 'It runs on your approval.',
    body: 'The plan clears validation, then comes back for review. Approve it and it runs, each action checked against policy before it fires.',
  },
  {
    step: 'Learn',
    title: 'Outcomes sharpen the next plan.',
    body: 'Every result feeds back through the runtime, so the next plan begins where the last one left off rather than from a blank page.',
  },
]

// One twin per role, one source of truth across the institution
// (docs/krim-content.md · Solutions — by role).
const ROLES = [
  'Chief Lending Officer',
  'Chief Risk Officer',
  'Head of Collections',
  'Head of Servicing',
  'Head of Compliance',
  'Head of Credit Ops',
  'Head of Analytics',
  'Contact Centre Lead',
]

// Control as four verbs — the oversight spine.
const CONTROLS = [
  { verb: 'See', title: 'Everything, live', body: 'Dashboards and queues across every stage and segment: what is moving, what is stuck, every SLA.' },
  { verb: 'Set', title: 'The rules', body: 'Which co-workers run for which segments, with contact windows, frequency caps, channels per jurisdiction, offers and tests.' },
  { verb: 'Step in', title: 'Whenever it matters', body: 'Sign-off on low-confidence or high-risk decisions, and supervisor control over which co-workers, campaigns and segments are live.' },
  { verb: 'Prove', title: 'What happened', body: 'Every interaction linked to the policy that applied, the validation result and the decision: what ran, why, and under which rule.' },
]

// Two seats, two questions — the same runtime, and how the work changes. Concrete
// and realist-aspirational; capability framing, never a claimed result.
const SCENARIOS = [
  {
    role: 'Head of Collections',
    ask: 'Bring down first-payment defaults next quarter, and keep every contact inside the rules.',
    shift: (
      <>
        Kula drafts the plan: the at-risk segments, the outreach, the co-workers to run it, every
        contact{' '}
        <span className="text-mint">pre-checked against contact-window and fairness rules</span>. It
        runs on her sign-off, and she watches it work. The campaign that used to wait on a build
        team starts the same afternoon.
      </>
    ),
  },
  {
    role: 'Chief Risk Officer',
    ask: 'Show me where policy exceptions are clustering this month, and what is driving them.',
    shift: (
      <>
        He reads the answer off the same live numbers, the reasoning attached, then asks Kula to
        tighten the rule, and the change{' '}
        <span className="text-mint">clears validation before it takes effect</span>. He watches the
        risk form in real time instead of finding it in a month-end report, and tightens the rule
        while it is still small.
      </>
    ),
  },
]

export default function KulaKupaDeskPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <LayerShell slug="kula">
        {/* ---- 1 · Hero: one seat, two jobs ---- */}
        <Section className="!pt-10">
          <div className="mx-auto max-w-[860px] text-center">
            <Reveal ground>
              <Eyebrow>For your teams</Eyebrow>
              <h1 className="mt-4 font-serif text-display-hero text-ink">
                Talk to your operation. <span className="text-grad-carved">Hold the controls.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[46ch] font-sans text-body-lg text-ink-2">
                The whole book on one desk, and a twin that already knows{' '}
                <span className="text-mint">your seat</span>.
              </p>
            </Reveal>
          </div>
        </Section>

        {/* ---- 2 · The two jobs, named — the legend for the page ---- */}
        <Section hairline className="!pt-2">
          <div className="mx-auto grid max-w-[900px] gap-5 sm:grid-cols-2">
            {FACETS.map((p, i) => (
              <Reveal key={p.name} delay={(i % 2) * 0.08}>
                <GlassCard className="flex h-full flex-col p-7 md:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-display-4 text-ink">{p.name}</h2>
                    <span className="shrink-0 font-mono text-label-micro uppercase tracking-[0.2em] text-mint/85">
                      {p.tag}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 font-sans text-body text-ink-2">{p.body}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 3 · Kula: Ask → Suggest → Act → Learn ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow tone="cyan">Kula · Ask</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              Say what you want to happen. The plan comes back built.
            </h2>
            <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
              You describe the outcome. Kula drafts the plan, checks it against your rules, and{' '}
              <span className="text-mint">your team approves it</span>. Then it runs.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FLOW.map((f, i) => (
              <Reveal key={f.step} delay={(i % 4) * 0.08} className="h-full">
                <div className="glass lume h-full p-7">
                  <span className="font-mono text-label-micro uppercase tracking-[0.18em] text-cyan">
                    {i + 1} · {f.step}
                  </span>
                  <h3 className="mt-4 font-serif text-display-4 text-ink">{f.title}</h3>
                  <p className="mt-3 font-sans text-body text-ink-2">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 4 · The role-twin — one twin per seat, one source of truth ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal ground>
              <div>
                <Eyebrow>Kula · a twin for every role</Eyebrow>
                <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                  End the argument over whose numbers are right.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  The Chief Risk Officer, the collections floor and the analyst each work through a
                  Kula twin tuned to their role, their team and their language — over{' '}
                  <span className="text-ink">one shared source of truth</span>.
                </p>
                <p className="mt-5 max-w-[52ch] font-sans text-body text-ink-2">
                  So no one loses a day reconciling spreadsheets, and the number in the board pack is
                  the number on the floor. The decisions that matter still come back to a person.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard className="p-8 md:p-10">
                <p className="font-mono text-label-micro uppercase tracking-[0.18em] text-mint">
                  One twin per role · one set of numbers
                </p>
                <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {ROLES.map((r) => (
                    <li key={r} className="flex items-baseline gap-3 font-sans text-body text-ink-2">
                      <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-1.5 rounded-full bg-mint" />
                      {r}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- 5 · The four controls ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>Kupa Desk · where you step in</Eyebrow>
            <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
              You see everything, and can step in anywhere.
            </h2>
            <p className="mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
              The co-workers run the operation; <span className="text-ink">you keep the controls</span>,
              across sales, servicing, collections and retention.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {CONTROLS.map((c, i) => (
              <Reveal key={c.verb} delay={(i % 2) * 0.08}>
                <div className="glass lume flex h-full flex-col p-7 md:p-8">
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                  <p className="mt-6 font-mono text-label-micro uppercase tracking-[0.18em] text-mint">{c.verb}</p>
                  <h3 className="mt-2 font-serif text-display-4 text-ink">{c.title}</h3>
                  <p className="mt-3 flex-1 font-sans text-body text-ink-2">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 6 · The Kupa Desk dashboards — one per operational section + the cross-cutting views ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow tone="cyan">Kupa Desk · the floor, live</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              The whole operation, on one screen.
            </h2>
            <p className="mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
              Kupa Desk draws from <span className="text-mint">the live operation</span> and refreshes
              as it moves. A view for each stage of the lifecycle, a view for what cuts across it, and
              teams compose the ones they need.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <DashboardExplorer />
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard
              accent
              className="mt-5 flex flex-col gap-3 p-7 md:flex-row md:items-center md:justify-between md:p-8"
            >
              <p className="max-w-[60ch] font-sans text-body text-ink-2">
                Ask in plain language and the answer comes back in moments. A board pack or an
                inspection-ready report is generated on demand.
              </p>
              <p className="shrink-0 font-mono text-label-micro uppercase tracking-[0.18em] text-mint">
                Live · on demand
              </p>
            </GlassCard>
          </Reveal>
        </Section>

        {/* ---- 7 · Every seat — concrete scenarios, how the work actually changes ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow tone="mint">Every seat, one operation</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              The work looks different in every seat.
            </h2>
            <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
              A collections lead and a risk officer open the same Kupa Desk and ask their own twin for
              completely different things, and both get an answer they can act on.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {SCENARIOS.map((s, i) => (
              <Reveal key={s.role} delay={(i % 2) * 0.08}>
                <GlassCard className="flex h-full flex-col p-8 md:p-9">
                  <p className="font-mono text-label-micro uppercase tracking-[0.18em] text-mint">
                    {s.role}
                  </p>
                  <p className="mt-5 font-serif text-[clamp(1.3rem,2.2vw,1.6rem)] leading-snug text-ink">
                    &ldquo;{s.ask}&rdquo;
                  </p>
                  <p className="mt-5 flex-1 font-sans text-body text-ink-2">{s.shift}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 8 · Close — the payoff ---- */}
        <Section hairline>
          <Reveal>
            <GlassCard accent className="mx-auto max-w-[820px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-2 text-ink">Nothing happens out of view.</h2>
              <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Your teams ask in their own words and stay in control of every decision. Every action is{' '}
                <span className="text-mint">validated before it fires</span>, supervised where it
                matters, and on the record after, so the people who answer for the operation can
                always answer for it.
              </p>
            </GlassCard>
          </Reveal>
        </Section>
      </LayerShell>
    </>
  )
}
