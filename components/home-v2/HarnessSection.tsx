'use client'

/**
 * HarnessSection — the agent-harness section, reverted to the live homepage's
 * original composition and copy (components/home/AgentHarness.tsx) at the
 * owner's request, 2026-10-28, and moved down the page.
 *
 * What came back from the original:
 *  · the wide 16:9 film at 520px in a 1fr / 1.15fr grid, film left, text right
 *  · the full paragraph naming the three controls, including the validator
 *    count and the fair-lending wording — both are canon in krim-content.md and
 *    are what /architecture, /krimos and the research pages already say, so the
 *    homepage matching them is consistency, not a new claim
 *  · the "Validated before it acts. Provable on demand." pull-quote
 *
 * What did not come back: the square crop, the one-sentence paragraph and the
 * single refusal card that the trimmed version carried. The original showed a
 * refusal in its own section further down ("the gate in action") rather than
 * inside this one.
 *
 * Position: the original ran pillars → harness, so this now sits directly after
 * ObjectionsAndPillars. It is the mechanism behind the answer that section has
 * just made. Neighbours as of 2026-12-02: #answer (a `well`) above, #flywheel
 * (plain) below — the harness shows the mechanism, then Kovida shows the model
 * that mechanism's record makes possible.
 */

import Reveal from '@/components/Reveal'
import HarnessVideo from '@/components/HarnessVideo'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export default function HarnessSection() {
  return (
    <Section id="harness" pad="tight">
      {/* centered header — the homepage convention */}
      <Reveal ground>
        <div className="mx-auto max-w-[760px] text-center">
          <Eyebrow>Safe agent harness</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-[26ch] font-serif text-display-1 text-ink">
            Agents that act. A harness that decides if they should.
          </h2>
        </div>
      </Reveal>

      <div className="mt-12 grid items-center gap-12 md:grid-cols-[1fr_1.15fr]">
        <Reveal delay={0.15}>
          <HarnessVideo maxWidth="520px" />
        </Reveal>

        {/* The copy sits straight on the ring backdrop with no well and no card,
            so it carries the house ground-scrim (HOUSE-STYLE §15). This column
            was the first place on the site to get one; as of 2026-12-01 every
            bare run of copy has it, which is what makes it a treatment rather
            than a patch. Nothing is drawn over the words: the ring is faded in
            their shape. Filling this wrapper with a panel is what made an
            earlier build read as a pale bar across the section. */}
        <div className="relative">
          <Reveal ground delay={0.12} className="relative">
            <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
              A bare AI agent will use any tool, in any order, with any parameters. In a
              regulated lender that is a liability. On KrimOS a Karta co-worker only proposes;
              what it proposes clears a 33-validator gate against your policy, fair-lending rules
              and consent records before anything happens, and{' '}
              <span className="text-mint">a human command surface</span> your risk and
              compliance teams own sits over all of it.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="relative">
            <GlassCard className="mt-9 inline-block px-8 py-6">
              <p className="font-serif text-display-2 text-ink">
                <span className="block">Validated before it acts.</span>
                <span className="block">Provable on demand.</span>
              </p>
            </GlassCard>
            <div className="mt-8">
              <CTA href="/research/safe-agent-harness" variant="secondary">
                Explore the agent harness
              </CTA>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
