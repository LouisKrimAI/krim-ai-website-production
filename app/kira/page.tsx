/**
 * /kira — Kira, the customer-facing layer of KrimOS.
 * The house-standard layer page: content-first, homepage glass, no devices.
 * Kira is the AI advisor your customers talk to, in the app and site they
 * already use and on every channel beyond it. The Krimkar name retired on
 * 2026-10-01 (owner); /krimkar permanently redirects here (next.config.mjs).
 * Shape: what it is (hero) → the advisor, placed → one thread across every
 * channel → acts within the rules → the dignified hand-off → closing impact.
 * Facts: docs/krim-content.md (Kira, consumer).
 * Server component — no client devices, no inline SVG/JSX contraptions.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import LayerShell from '@/components/krimos/LayerShell'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, GlassCard } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Kira — for your customers',
  description:
    'Kira is the AI customer advisor your customers meet on WhatsApp, voice, chat, SMS and email: one conversation that remembers, in their own language.',
  alternates: { canonical: 'https://www.krim.ai/kira' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Kira — for your customers',
    description:
      'Kira is the AI customer advisor your customers meet on WhatsApp, voice, chat, SMS and email: one conversation that remembers, in their own language.',
    url: 'https://www.krim.ai/kira',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'KrimOS', item: 'https://www.krim.ai/krimos' },
    { '@type': 'ListItem', position: 3, name: 'Kira', item: 'https://www.krim.ai/kira' },
  ],
}

// one thread across every channel (docs/krim-content.md · Kira)
const CHANNELS = [
  {
    title: 'Wherever they reach you',
    body: 'WhatsApp, a phone call, IVR, web chat, SMS or email: the same advisor answers, with the whole history already in hand. The channel changes; the conversation does not.',
  },
  {
    title: 'It carries the whole story',
    body: 'A customer can start on WhatsApp, call in, then pick up on your site, and Kira remembers. Context is preserved from application to payoff, never restarted at the door.',
  },
  {
    title: 'In their own words',
    body: 'Kira speaks the customer’s language: 50+ global languages, 13+ of them Indian. It clarifies an ambiguous answer mid-conversation rather than routing them away.',
  },
]

export default function KiraPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <LayerShell slug="kira">
        {/* ---- Hero: what it is ---- */}
        <Section className="!pt-10">
          <div className="mx-auto max-w-[840px] text-center">
            <Reveal ground>
              <Eyebrow>For your customers</Eyebrow>
              <h1 className="mt-4 font-serif text-display-hero text-ink">
                <span className="text-grad-carved">One relationship</span>, the whole way through.
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[42ch] font-sans text-body-lg text-ink-2">
                The advisor your customers meet on every channel, in their own language.
              </p>
            </Reveal>
          </div>
        </Section>

        {/* ---- Explainer: what Kira is, and where your customers meet it ---- */}
        <Section hairline className="!pt-2">
          <Reveal ground>
            <div className="mx-auto max-w-[640px] text-center">
              <Eyebrow>What Kira is</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                The advisor inside your app, and on{' '}
                <span className="text-mint">every channel beyond it</span>.
              </h2>
              <p className="mx-auto mt-6 max-w-[50ch] font-sans text-body text-ink-2">
                Your customers open the app to check a balance, make a payment or get help. Kira is
                who they talk to when they would rather just ask.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-[860px]">
              {/* the self-service shell your customers already open */}
              <div className="glass relative overflow-hidden rounded-[var(--r-xl)] p-5 md:p-7">
                {/* app chrome: name + a hint of self-service */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-ink-3/60" />
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-3">
                      The app · self-service
                    </span>
                  </div>
                  <div aria-hidden className="flex items-center gap-2">
                    {['Balance', 'Pay', 'Help'].map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-ink/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink-3"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-4 max-w-[44ch] font-sans text-body text-ink-2">
                  The app and site your customers open to check a balance, make a payment or get
                  help, on their own time.
                </p>

                {/* Kira — the advisor, nested inside the frame */}
                <div className="mt-6 rounded-[var(--r-lg)] border border-mint/25 bg-mint/[0.035] p-5 md:p-6">
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_rgb(var(--c-mint)_/_0.7)]" />
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mint">
                      Kira · the advisor
                    </span>
                  </div>

                  {/* a single, calm conversation thread */}
                  <div className="mt-4 space-y-3">
                    <p className="ml-auto max-w-[80%] rounded-[var(--r)] rounded-tr-sm border border-ink/10 bg-ink/[0.03] px-4 py-2.5 font-sans text-[0.9rem] text-ink-2 sm:max-w-[60%]">
                      Can I move my payment to the 5th?
                    </p>
                    <p className="max-w-[85%] rounded-[var(--r)] rounded-tl-sm border border-mint/20 bg-mint/[0.06] px-4 py-2.5 font-sans text-[0.9rem] text-ink sm:max-w-[68%]">
                      Done. Your next payment is set for the 5th, and it&rsquo;s within your plan.
                    </p>
                  </div>

                  <p className="mt-5 font-sans text-[0.9rem] text-ink-2">
                    One thread that remembers, in their language, with{' '}
                    <span className="text-mint">every action validated</span> before it happens.
                  </p>
                </div>
              </div>

              {/* relationship caption */}
              <p className="mt-5 text-center font-sans text-caption text-ink-3">
                Self-service, and a real conversation when they want one.
              </p>
            </div>
          </Reveal>
        </Section>

        {/* ---- One thread across every channel ---- */}
        <Section hairline>
          <Reveal ground>
            <Eyebrow>One thread, every channel</Eyebrow>
            <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
              The same advisor, no matter how they get in touch.
            </h2>
            <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
              Most customers tell their story over and over: a new agent, a new channel, a fresh
              start each time. Kira holds a single thread across all of them, so nobody has to begin
              again.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 0.08}>
                <div className="glass lume h-full p-7">
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                  <h3 className="mt-6 font-serif text-display-4 text-ink">{c.title}</h3>
                  <p className="mt-3 font-sans text-body text-ink-2">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- Acts, within the rules ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal ground>
              <div>
                <Eyebrow>Within the rules</Eyebrow>
                <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                  Helpful, and never out of line.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  Kira takes action: it moves a due date, sets up a plan, sends a
                  statement. Every one of those actions runs only inside consent and the
                  contact-window rules. It reaches out when it&rsquo;s allowed to, stays quiet when
                  it isn&rsquo;t, and never oversteps to get the job done.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard className="p-8 md:p-10">
                <p className="font-sans text-body-lg leading-relaxed text-ink-2">
                  Your compliance team sets the boundary once, and{' '}
                  <span className="text-ink">
                    every action Kira takes is checked against it before it happens.
                  </span>
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- The dignified hand-off ---- */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow tone="gold">When a moment needs a person</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Knowing when to step back is part of the job.
              </h2>
              <p className="mx-auto mt-7 max-w-[56ch] font-sans text-body-lg text-ink-2">
                A dispute, a hardship, a sensitive segment: some moments deserve a human, and Kira
                hands them over. The whole conversation travels with the hand-off, so the person
                picks up exactly where the customer left off. Nothing to repeat, no story to retell.
              </p>
            </div>
          </Reveal>
        </Section>

        {/* ---- Closing impact ---- */}
        <Section hairline>
          <Reveal>
            <GlassCard className="mx-auto max-w-[820px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-2 text-ink">Every customer, treated like the only one.</h2>
              <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
                One advisor who remembers, speaks their language and always stays inside the rules,
                from the first application to the final payment. That is the relationship Kira
                gives every customer you serve.
              </p>
              <p className="mt-6 font-sans text-body-sm text-ink-3">
                See every surface a customer meets →{' '}
                <Link href="/solutions" className="text-mint underline-offset-4 hover:underline">
                  Solutions
                </Link>
              </p>
            </GlassCard>
          </Reveal>
        </Section>
      </LayerShell>
    </>
  )
}
