'use client'

/**
 * LifecycleSection — §2, the live homepage's lifecycle section, trimmed.
 *
 * The owner's verdict on the live version: "this is much better… maybe you
 * could trim the heading slightly… but otherwise, I prefer this." So the scene,
 * the three outcomes and the voice are unchanged. What came out:
 *  · the heading's second clause (the arc beneath it draws the span already)
 *  · the standfirst (the arc and the cards say it)
 *  · the in-card titles move from display-2 to display-4, the sanctioned in-card
 *    token — display-2 inside a 278px card was off-scale
 *  · the "Explore every stage" pill, which pointed at the deep instrument that
 *    now lives on /krimos
 *
 * Claim fix carried over: the gate covers the actions AI co-workers take, so
 * the outcome copy never says "every action" unqualified.
 */

import Reveal from '@/components/Reveal'
import { Section, Eyebrow, GlassCard } from '@/components/ui'
import LifecycleHorizon from '@/components/home/LifecycleHorizon'

const OUTCOMES = [
  { impact: 'Scale without the headcount.', hi: 'Scale', tag: 'AI co-workers carry the volume.' },
  { impact: 'Audit evidence in minutes.', hi: 'minutes', tag: 'The record writes itself.' },
  { impact: 'Smarter with every decision.', hi: 'Smarter', tag: 'The world model learns.' },
] as const

export default function LifecycleSection() {
  return (
    <Section id="lifecycle" pad="tight">
      <Reveal ground>
        <div className="mx-auto max-w-[900px] text-center">
          <Eyebrow>The agent operating system</Eyebrow>
          <h2 className="mt-4 font-serif text-display-1 text-ink">
            <span className="text-grad-carved-green">KrimOS</span> runs the whole loan.
          </h2>
        </div>
      </Reveal>

      <LifecycleHorizon />

      <Reveal delay={0.18}>
        <div className="mx-auto mt-6 grid max-w-[960px] auto-rows-fr gap-4 text-center md:grid-cols-3 lg:gap-5">
          {OUTCOMES.map(({ impact, hi, tag }) => {
            const [pre, post] = impact.split(hi)
            return (
              <GlassCard key={impact} hover className="flex h-full flex-col px-7 py-6">
                <h3 className="font-serif text-display-4 text-ink">
                  {pre}
                  <span className="text-mint">{hi}</span>
                  {post}
                </h3>
                <p className="mt-3 font-mono text-label-micro uppercase text-ink-2">{tag}</p>
              </GlassCard>
            )
          })}
        </div>
      </Reveal>
    </Section>
  )
}
