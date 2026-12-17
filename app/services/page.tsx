/**
 * /services — engagement: pilot to go-live. STANDALONE page (not LayerShell),
 * built on the homepage/krimos design DNA: SiteHeader + Reveal,
 * calm glass + type, no devices, no hero image.
 * Shape: hero (pilot → proof → go-live) → the path (three stages as glass
 * cards, each with what happens + a clear exit) → what Krim brings → expansion
 * (the system compounding) → CTA.
 * Facts: docs/krim-content.md (Engagement — pilot to scale, lines 298–303;
 * the learning curve, 206/271). Invents nothing beyond the docs.
 */

import type { Metadata } from 'next'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'From technical deep-dive to production go-live: a scoped pilot, proof of value on your own baseline, then a contracted go-live, one stage at a time.',
  alternates: { canonical: 'https://www.krim.ai/services' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Services — pilot to go-live',
    description:
      'From technical deep-dive to production go-live: a scoped pilot, proof of value on your own baseline, then a contracted go-live, one stage at a time.',
    url: 'https://www.krim.ai/services',
  },
}

const DEMO_HREF = '/contact'

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.krim.ai/services' },
  ],
}

// The three stages — verbatim facts from docs/krim-content.md (Engagement).
/**
 * Where to start. From the Sep'26 enterprise deck p14: a first workflow should
 * clear four tests — enough volume to matter in ninety days, policy already
 * written down, a recoverable consequence if an action is wrong, and a number
 * you already track. These four clear them for different reasons, which is the
 * point: a buyer picks by the pressure they are already under.
 *
 * The deck's India-shaped file volumes are deliberately left out — this site
 * serves four regions.
 */
const ENTRY = [
  {
    title: 'Recovery & collections conduct',
    why: 'Regulatory pressure',
    body: 'Recovery conduct is where conduct rules are tightest, and where wrongful contact turns into a quantified liability. Governing a contact before it happens is the direct answer to that.',
    tone: 'gold' as const,
  },
  {
    title: 'Underwriting & approval speed',
    why: 'Growth pressure',
    body: 'The copilot assembles the file, checks it against your policy and drafts the recommendation. The officer still decides. Measured in turnaround and throughput rather than cost taken out.',
    tone: 'mint' as const,
  },
  {
    title: 'Video KYC',
    why: 'Bounded and measurable',
    body: 'Self-contained, high volume, and an unambiguous pass or fail with the evidence pack assembled as it runs. The cleanest proof that governed autonomy works before you widen it.',
    tone: 'cyan' as const,
  },
  {
    title: 'Income & employment verification',
    why: 'Lowest risk',
    body: 'The rules are already deterministic, and a wrong call is caught at the next step rather than reaching a customer. The least exposed way to put a co-worker into live work.',
    tone: 'mint' as const,
  },
]

const STAGES = [
  {
    no: '01',
    span: 'Scope & security',
    title: 'Technical deep-dive',
    body: 'Our engineers sit with yours for an architecture, security and integration review: how KrimOS reads from and writes to the systems you already run, inside your perimeter.',
    exit: 'A scoped pilot and a signed data-handling envelope.',
  },
  {
    no: '02',
    span: 'Your data, ring-fenced',
    title: 'Proof of value',
    body: 'One workflow, usually collections or servicing, runs on synthetic or ring-fenced data. Real co-workers, real validation, no exposure to live records until you are ready.',
    exit: 'Measured outcomes against your own baseline.',
  },
  {
    no: '03',
    span: 'Into production',
    title: 'Pilot to go-live',
    body: 'The proven workflow moves into production with full audit and governance live: every action validated before it executes, every outcome recorded in the ledger.',
    exit: 'A contracted go-live and an expansion roadmap.',
  },
] as const

// What Krim brings — the approach that makes a fast, low-risk start real. Kept to what we
// can stand behind: no hard exit guarantees, no absolutes on integration.
const BRINGS = [
  {
    title: 'Built to fit your stack',
    body: 'KrimOS integrates directly with the bureaus, account aggregators, KYC, payment and e-sign services your credit workflow already uses, and no credential you configure goes live on one person’s say-so. Your borrower, repayment, contact and prospect files arrive by secure SFTP, typed on the way in, so week one is a mapping exercise rather than a migration.',
  },
  {
    title: 'Proof on your own data',
    body: 'The proof of value runs on ring-fenced data and is measured against your own baseline, in your numbers rather than a generic case study.',
  },
  {
    title: 'You sign off before we move',
    body: 'Each stage ends in a named deliverable: a scoped pilot, a measured result, a contracted go-live. You decide whether there is a next one.',
  },
  {
    title: 'Audit and governance from day one',
    body: 'The validation gate and the immutable ledger are live from the pilot, not added at go-live.',
  },
] as const

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader />
      <main className="relative z-10">
        {/* ---- 1 · Hero — the promise: proof on your own data before you commit ---- */}
        <Section className="!pt-24 !pb-24 min-h-[85vh] flex items-center [&>div]:w-full">
          <div className="mx-auto max-w-[860px] text-center">
            <Reveal ground>
              <Eyebrow>From pilot to scale</Eyebrow>
              <h1 className="mt-5 font-serif text-display-hero text-ink">
                <span className="text-grad-carved">Prove it</span> on your own data first.
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                See it work on <span className="text-ink">your own data</span>, measured against your
                own baseline, and go live only once the proof is in.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/krimos" variant="secondary">
                  See KrimOS
                </CTA>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ---- 2 · The path — three stages as glass cards, each with an exit ---- */}
        {/* ---- Where to start ----
                Before the path, the choice. A buyer does not pick a pilot from a
                menu of our capabilities; they pick the pressure they are already
                under. Four candidates, each clearing the same four tests for a
                different reason. */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>Where to start</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Pick the one your board is already asking about.
              </h2>
              <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
                A first workflow wants enough volume to matter in ninety days, policy that is
                already written down, a recoverable consequence if an action is wrong, and{' '}
                <span className="text-ink">a number you already track</span>.
              </p>
            </div>
          </Reveal>
          <ul className="mt-12 grid auto-rows-fr gap-5 md:grid-cols-2">
            {ENTRY.map((e, i) => (
              <Reveal key={e.title} delay={(i % 2) * 0.08}>
                <li className="h-full">
                  <div className="glass lume flex h-full flex-col p-8">
                    <Eyebrow tone={e.tone}>{e.why}</Eyebrow>
                    <h3 className="mt-4 font-serif text-display-2 text-ink">{e.title}</h3>
                    <p className="mt-4 font-sans text-body text-ink-2">{e.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section hairline>
          <Reveal ground>
            <Eyebrow>The path</Eyebrow>
            <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
              Each stage has to earn the next one.
            </h2>
            <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
              No big-bang rollout. Prove the architecture, then the value, then run
              it in production, one stage at a time.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {STAGES.map((s, i) => (
              <Reveal key={s.no} delay={i * 0.1}>
                <div className="glass lume flex h-full flex-col p-7 md:p-8">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[13px] tracking-[0.16em] text-mint">{s.no}</span>
                    <span className="font-mono text-label-micro uppercase tracking-[0.18em] text-ink-3">
                      {s.span}
                    </span>
                  </div>
                  <span aria-hidden className="mt-5 block h-[3px] w-12 rounded-full bg-mint/70" />
                  <h3 className="mt-6 font-serif text-display-4 text-ink">{s.title}</h3>
                  <p className="mt-3 flex-1 font-sans text-body text-ink-2">{s.body}</p>
                  <div className="mt-7 border-t border-soft pt-5">
                    <p className="font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">Exit</p>
                    <p className="mt-2 font-sans text-[14px] leading-relaxed text-ink">{s.exit}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 3 · What Krim brings — proof at every stage ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>Before you commit</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              Nothing here is a leap of faith.
            </h2>
            <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
              Fitting your stack, governing every action and proving the numbers against your own
              baseline are not phase two. They are how the first two weeks are spent.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {BRINGS.map((b, i) => (
              <Reveal key={b.title} delay={(i % 2) * 0.1}>
                <div className="glass lume h-full p-7 md:p-8">
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                  <h3 className="mt-6 font-serif text-display-4 text-ink">{b.title}</h3>
                  <p className="mt-3 font-sans text-body text-ink-2">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 4 · Expansion — after go-live, the system compounds ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal ground>
              <div>
                <Eyebrow>After go-live</Eyebrow>
                <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                  The hard part only happens once.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  Expansion goes domain by domain, workflow by workflow, the{' '}
                  <span className="text-ink">same runtime, the same audit trail, the same governance</span>{' '}
                  carrying across. Every new co-worker inherits what the last one proved, and the
                  ledger that records them keeps making the next decision sharper.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard accent className="p-8 md:p-10">
                <p className="font-serif text-[clamp(1.4rem,2.4vw,1.85rem)] leading-snug text-ink">
                  More co-workers, more of the lifecycle, and a system that is materially better than
                  go-live by year two.
                </p>
                <p className="mt-6 font-mono text-label-micro uppercase tracking-[0.18em] text-mint">
                  Measured against your own go-live
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- 5 · Close / CTA ---- */}
        <Section hairline>
          <Reveal>
            <GlassCard className="mx-auto max-w-[760px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                Start with the proof.
              </h2>
              <p className="mx-auto mt-5 max-w-[48ch] font-sans text-body text-ink-2">
                See KrimOS run on your own data, and a clear path from pilot to go-live.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/trust" variant="secondary">
                  How it deploys
                </CTA>
              </div>
            </GlassCard>
          </Reveal>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
