/**
 * /krimos/karta — Karta, the AI co-workers (a core KrimOS layer).
 *
 * Shape: hero → what they are → the marketplace → Agent Studio → what holds
 * them → close. The copy never counts the co-workers (memory:
 * karta-agent-count-canon); the marketplace shows them instead.
 * Agent Studio is a real, shipped feature (platform
 * docs: AGENT-STUDIO-MULTI-TENANCY, 4-Studio architecture): the no-code place
 * you build a co-worker — persona, voice, video avatar, flow, skills, limits.
 */

import type { Metadata } from 'next'
import LayerShell from '@/components/krimos/LayerShell'
import AgentMarketplace from '@/components/krimos/AgentMarketplace'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Karta — the co-workers',
  description:
    'Karta are the autonomous co-workers of KrimOS. They run the lending operation with every action cleared by the validation gate before it fires.',
  alternates: { canonical: 'https://www.krim.ai/krimos/karta' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Karta — the co-workers',
    description:
      'Karta are the autonomous co-workers of KrimOS, running the lending operation across the contact centre and the back office. Built and tuned in Agent Studio — persona, voice, video avatar, workflow and limits — with no engineering cycle.',
    url: 'https://www.krim.ai/krimos/karta',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'KrimOS', item: 'https://www.krim.ai/krimos' },
    { '@type': 'ListItem', position: 3, name: 'Karta', item: 'https://www.krim.ai/krimos/karta' },
  ],
}

// what you set in Agent Studio — build and tune a co-worker, no code. Grounded
// in the platform's Agent Studio (persona, voice + video avatar, flow, skills,
// authority); generalised for a global audience (no vendor names).
const STUDIO: string[] = [
  'Create a new co-worker: from scratch, or by cloning one and adapting it.',
  'Give it a persona: tone, manner and escalation style.',
  'Give it a voice, and a video avatar: how it sounds, and how it shows up.',
  'Design its conversation flow: the steps it follows, with branches and checks.',
  'Bind its skills and knowledge: the actions it can take and the policies it knows.',
  'Set its authority: how far it can act on its own before it hands to a person.',
]

export default function KartaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <LayerShell slug="karta">
        {/* ---- Hero ---- */}
        <Section className="!pt-10">
          <div className="mx-auto max-w-[820px] text-center">
            <Reveal ground>
              <Eyebrow>The co-workers</Eyebrow>
              <h1 className="mt-4 font-serif text-display-hero text-ink">
                Hand over the hours your <span className="text-grad-carved">cost line</span> is made of.
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[44ch] font-sans text-body-lg text-ink-2">
                Repeatable lending work, run end to end, with{' '}
                <span className="text-mint">your policy checked at every step</span>.
              </p>
            </Reveal>
          </div>
        </Section>

        {/* ---- What they are ---- */}
        <Section hairline>
          <div className="mx-auto max-w-[760px] text-center">
            <Reveal ground>
              <Eyebrow>What they are</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Autonomous co-workers. <span className="text-mint">You set the limits.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
                Karta are the autonomous co-workers of KrimOS, composed from validated primitives and
                configured in plain language, never coded by hand. You set how far each one runs on
                its own: <span className="text-ink">Acts alone</span> inside the limits you set,{' '}
                <span className="text-ink">Proposes</span> where a person approves, or{' '}
                <span className="text-ink">Reserved</span> where the work stays with people — per
                workflow and per segment. You can let a workflow move toward autonomy as its
                outcomes earn it.
              </p>
            </Reveal>
          </div>
        </Section>

        {/* ---- The agent marketplace — the hiring floor: filterable specialist
                profiles with persona avatars; ends on "Compose your own" ---- */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>The agent marketplace</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                A <span className="text-mint">specialist</span> for every part of the operation.
              </h2>
              <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
                Browse the floor by stage. Each specialist is composed from validated primitives and
                runs in the mode you set. If the one you need isn&rsquo;t here,{' '}
                <span className="text-mint">compose it in Agent Studio</span>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-[1040px]">
              <AgentMarketplace />
            </div>
          </Reveal>
        </Section>

        {/* ---- Agent Studio — build and tune your own co-workers, no code ---- */}
        <Section hairline id="agent-studio">
          <div className="grid items-center gap-12 md:grid-cols-[0.95fr_1.05fr]">
            <Reveal ground>
              <div>
                <Eyebrow>Agent Studio</Eyebrow>
                <h2 className="mt-4 max-w-[16ch] font-serif text-display-1 text-ink">
                  Build a co-worker, <span className="text-mint">no code</span>.
                </h2>
                <p className="mt-6 max-w-[48ch] font-sans text-body-lg text-ink-2">
                  Your team builds and tunes every co-worker in{' '}
                  <span className="text-mint">Agent Studio</span>, with no engineering ticket and
                  no release cycle.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard className="p-8 md:p-9">
                <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                <p className="mt-5 font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">
                  In Agent Studio
                </p>
                <ul className="mt-6 space-y-5 border-t border-soft pt-6">
                  {STUDIO.map((item) => {
                    const [lead, ...rest] = item.split(': ')
                    const restText = rest.join(': ')
                    return (
                      <li key={item} className="flex gap-3.5">
                        <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                        <span className="font-sans text-body text-ink-2">
                          <span className="text-ink">{lead}</span>
                          {restText ? `: ${restText}` : ''}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- What holds them ----
                Replaces two grids that were cut: a generic capability list
                ("Take action", "At any scale") a sceptic could not price, and an
                impact grid that duplicated /lending and the homepage. Breadth of
                workforce reads as risk to a CRO unless the control is stated
                immediately after it. */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[700px] text-center">
              <Eyebrow tone="mint">What holds them</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Nothing commits until your policy says it may.
              </h2>
              <p className="mx-auto mt-6 max-w-[56ch] font-sans text-body-lg text-ink-2">
                A co-worker proposes; the gate decides. Every premise checked, every authority
                checked, and the action tested against the ways this kind of action goes wrong, all
                before it commits, and{' '}
                <span className="text-ink">a refusal is recorded as carefully as an execution</span>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10 flex justify-center">
              <CTA href="/krimos/kendra" variant="secondary">
                See the engine and the gate
              </CTA>
            </div>
          </Reveal>
        </Section>

        {/* ---- Close ---- */}
        <Section hairline>
          <div className="mx-auto max-w-[720px] text-center">
            <Reveal ground>
              <h2 className="font-serif text-display-2 text-ink">
                Give the work away. <span className="text-grad">Keep the authority.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-[52ch] font-sans text-body-lg text-ink-2">
                You set how far each one runs on its own, and you can see every move it made and
                every one it was stopped from making.
              </p>
              {/* one CTA here: the harness link already sits two sections up,
                  and LayerShell adds its own nav and close below. */}
              <div className="mt-9 flex justify-center">
                <CTA href="/contact">Book a demo</CTA>
              </div>
            </Reveal>
          </div>
        </Section>
      </LayerShell>
    </>
  )
}
