/**
 * HomeBodyV2 — the restructured homepage, built as a COMPARISON BUILD at
 * /home-v2 so the live homepage (components/home/HomeBody.tsx) is untouched
 * and the two can be viewed side by side. Plan: docs/HOMEPAGE-RESTRUCTURE-2026-09.md.
 *
 * Two rules govern this page:
 *  1. ONE IDEA PER SECTION, in as few words as carry it. The budget is ~55
 *     words of prose per section (headline, lead, card lines), hard ceiling 70.
 *     Over that, it is two sections or it belongs on an inner route.
 *  2. THE GRAPHICS ARE THE POINT. The harness film and the Kovida flywheel are
 *     signature assets: as the copy shrinks they get MORE room, centred and
 *     generous, never squeezed into a column beside a paragraph.
 *
 * Order: hero · what it runs · what it is worth · the named parts · the
 * objections and the pillars · Kovida · how it stays safe · fit and
 * credibility · how you start · close. The harness sat third until 2026-10-28;
 * the owner moved it down, into the original homepage's order, where the
 * pillars make the claim and the harness is the mechanism behind it. The
 * objections moved up beneath "Inside KrimOS" on 2026-11-20, so the problem
 * lands straight after the parts built to answer it.
 *
 * Claim discipline (docs/internal/krimos-deck-vs-build.md): the gate covers
 * actions AI co-workers take, so nothing says "every action" unqualified; no
 * connector counts; no validator count; figures modelled and labelled. Nothing
 * here comments on commercial status in any direction.
 */

import Image from 'next/image'
import Reveal from '@/components/Reveal'
import HomeHero from '@/components/home/HomeHero'
import LayerExplorer from './LayerExplorer'
import IntegrationsMarquee from '@/components/home/IntegrationsMarquee'
import Recognition from '@/components/home/Recognition'
import LifecycleSection from './LifecycleSection'
import HarnessSection from './HarnessSection'
import ProofBand from './ProofBand'
import ProofOfValue from './ProofOfValue'
import ObjectionsAndPillars from './ObjectionsAndPillars'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

const DEMO_HREF = '/contact'


const START_STEPS = [
  { n: '01', label: 'Deep-dive', detail: 'Your policies, products and systems, mapped with you.', rgb: 'var(--cyan-rgb)' },
  { n: '02', label: 'Proof on your data', detail: 'KrimOS runs a real slice of your operation.', rgb: 'var(--stage-4)' },
  { n: '03', label: 'In production', detail: 'Live under your rules, with the full record.', rgb: 'var(--mint-rgb)' },
] as const

/** Act boundary. Three on the page, no more: what it does · what it is worth ·
 *  what it stands on. */
function ActRule() {
  return (
    <span
      aria-hidden
      className="mx-auto block h-px max-w-site bg-gradient-to-r from-transparent via-ink/10 to-transparent"
    />
  )
}

export default function HomeBodyV2() {
  return (
    <main>
      {/* ──────────────── 1 · Hero
          Reverted 2026-12-07 at the owner's request to the original hero copy:
          no props, so HomeHero renders its own defaults — the "All-in-one agent
          solutions for lending services" subline and no second line beneath it.
          What ran here between 2026-12-01 and 2026-12-07, should it be wanted
          back: subline="The Agent Operating System for Lending" and
          sublineDetail="Specialist AI co-workers, under your control.", with a
          fourth h1 line "in Lending" in HomeHero. Both props still exist on the
          component; passing them again restores that version exactly. */}
      <HomeHero />

      <div className="relative z-10">
        {/* ──────────────── 2 · What it runs */}
        <LifecycleSection />

        {/* ──────────────── act boundary · what it does → what it is worth. */}
        <ActRule />

        {/* ──────────────── 3 · Proof — the figures are the argument, so no lead.
                The headline is a tri-colon over the six figures in the band:
                faster decisions (origination, underwriting) · a cleaner book
                (servicing, collections, compliance) · the same team (operating
                model). Reword the band and reword this with it. */}
        <Section id="proof" pad="tight" well>
          {/* No `ground` here: this Section carries a `well`, which is the same
              wash at section scale. Copy inside one is already held and must not
              take a second (HOUSE-STYLE §15). */}
          <Reveal>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>Impact</Eyebrow>
              <h2 className="mx-auto mt-4 max-w-[26ch] font-serif text-display-1 text-ink">
                Faster decisions, a cleaner book, the same team.
              </h2>
            </div>
          </Reveal>
          <div className="mt-10">
            <ProofBand />
          </div>
        </Section>


        {/* ──────────────── 4 · The layers — the explorer design the owner
                singled out, carrying the six decided layers in deck order */}
        <Section id="platform" pad="tight">
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>Inside KrimOS</Eyebrow>
              <h2 className="mx-auto mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                The operating system for lending.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-10">
              <LayerExplorer />
            </div>
          </Reveal>
        </Section>

        {/* ──────────────── act boundary · what it is worth → what it stands on */}
        <ActRule />

        {/* ──────────────── 5 · The objections, and the pillars that answer them.
                Moved up to sit directly under "Inside KrimOS" at the owner's
                request (2026-11-20): the reader meets the named parts, then
                straight away the problem those parts exist to solve. */}
        <ObjectionsAndPillars />

        {/* ──────────────── 6 · How it stays safe. Owner-ordered 2026-12-02 to sit
                directly after the pillars, which is the order this component was
                written for: the pillars make the claim, the harness is the
                mechanism behind it. The harness is also the concrete thing —
                co-workers, a gate, a command surface — so it earns the right to
                introduce Kovida, which is the model the record makes possible. */}
        <HarnessSection />

        {/* ──────────────── 7 · Kovida — a square graphic beside its text, so the
                image keeps its full 560px and the section still lands in one screen.
                Now follows the harness (2026-12-02): the mechanism is shown first,
                then the model that mechanism's record makes possible. */}
        <Section id="flywheel" pad="tight">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16">
            <Reveal ground>
              <div>
                <Eyebrow>Kovida &mdash; the world lending model</Eyebrow>
                <h2 className="mt-4 max-w-[18ch] font-serif text-display-1 text-ink">
                  The book teaches the model that runs it.
                </h2>
                <p className="mt-6 max-w-[48ch] font-sans text-body-lg text-ink-2">
                  One runtime runs the whole lifecycle and records every action with its
                  reasoning, so Kovida builds a connected model of how your lending behaves
                  and <span className="text-mint">sharpens with every outcome</span>.
                </p>
                <div className="mt-8">
                  <CTA href="/research/world-lending-model" variant="secondary">
                    Explore Kovida
                  </CTA>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-clip">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{ background: 'radial-gradient(58% 58% at 50% 50%, rgb(var(--c-cyan) / 0.10) 0%, rgb(var(--c-mint) / 0.04) 40%, transparent 70%)' }}
                />
                <Image
                  src="/images/krimos/flywheel-clear.png"
                  alt="The KrimOS flywheel, a glass ring of light turning through validate, act, record and learn, cyan warming to mint as the cycle compounds."
                  width={1196}
                  height={1196}
                  sizes="(max-width: 1024px) 82vw, 560px"
                  className="krim-flywheel relative h-full w-full object-contain"
                />
              </div>
            </Reveal>
          </div>
        </Section>


        {/* ──────────────── 8 · Fit, then credibility — the logos and the
                recognition strip together, which is how the live page showed
                them. The connector count the live copy carried is not
                supportable, and neither is core / LOS / LMS connectivity:
                verified against origin/GTM 2026-12-16, there are ZERO adapters
                to any core, LOS or LMS, and no link to a lender's telephony.
                The claim is what is actually true. */}
        <Section id="integrations" pad="tight" well>
          <div className="mx-auto max-w-[760px] text-center">
            <Reveal>
              <h2 className="font-serif text-display-2 leading-tight text-ink">
                Works with the systems you already run.
              </h2>
              <p className="mx-auto mt-5 max-w-[48ch] font-sans text-body-lg text-ink-2">
                KrimOS integrates directly with the services your credit workflow already runs on,
                from bureaus and account aggregators to KYC, payments and e-sign. Bulk data arrives
                by secure SFTP, and nothing you configure goes live until{' '}
                <span className="text-ink">a second person approves it</span>.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="mt-12">
              <IntegrationsMarquee />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8">
              <Recognition />
            </div>
          </Reveal>
        </Section>

        {/* ──────────────── 9 · The ask. "How you start" and the 30-day proof
                were the same beat twice: step 02 is literally proof on your
                data. One section, one path, one offer. */}
        {/* `well` REMOVED 2026-12-02, measured. A well is not a background
            wash, it is a ring dimmer: it removes ~56% of the ring's texture
            across its whole band, and the loss traces the ring's bright limbs
            rather than the centre. This section sat directly below
            #integrations, so the two put ~1,658px — about two viewport heights
            at 1440 — of continuously suppressed ring back to back, which is the
            one place the homepage's alternation flattened. Its content is a
            GlassCard 3-up plus ProofOfValue, both self-holding, so the well
            bought nothing the cards did not already provide. The header block
            takes `ground` instead, at a fraction of the ring cost. */}
        <Section id="start" pad="tight">
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>How you start</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Prove it on your own book first.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="mx-auto mt-12 grid max-w-[1000px] auto-rows-fr gap-5 lg:grid-cols-3">
              {START_STEPS.map((st) => (
                <li key={st.n}>
                  <GlassCard className="flex h-full flex-col p-8">
                    <span
                      className="font-mono text-label-micro leading-none"
                      style={{ color: `rgba(${st.rgb},0.9)` }}
                    >
                      {st.n}
                    </span>
                    <h3 className="mt-4 font-serif text-display-4 text-ink">{st.label}</h3>
                    <p className="mt-3 font-sans text-body text-ink-2">{st.detail}</p>
                  </GlassCard>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-6">
              <ProofOfValue />
            </div>
          </Reveal>
        </Section>


        {/* ──────────────── act boundary · into the close */}
        <ActRule />

        {/* ──────────────── 10 · Close */}
        <Section id="close" pad="air">
          <Reveal ground>
            <div className="mx-auto max-w-[940px] text-center">
              <span aria-hidden className="mx-auto block h-[3px] w-16 rounded-full bg-gradient-to-r from-mint to-cyan" />
              <h2 className="mt-10 font-serif text-display-1 text-ink">
                Watch your operations come <span className="text-grad">alive</span>.
              </h2>
              <div className="mt-10 flex justify-center">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
              </div>
              {/* This line's whole job is to close the page on the line it
                  opened with, so it tracks the h1 verbatim. It has drifted from
                  the hero twice now — once when the hero gained "in Lending"
                  (2026-12-01) and once when it lost it again (2026-12-07) — and
                  both times the two read as variants of one tagline. If the h1
                  changes, change this in the SAME edit. */}
              <p className="mt-12 font-serif text-display-2 italic text-ink-2">
                Sovereign superintelligence, for safe autonomy.
              </p>
            </div>
          </Reveal>
        </Section>
      </div>
    </main>
  )
}
