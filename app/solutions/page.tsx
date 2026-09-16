/**
 * /solutions — the tangible layer. Where /krimos sells the engine and
 * /loan-products sells the breadth, this page sells what a customer or an
 * ops team could see tomorrow: the Krimkar app, video KYC, voice. Three
 * cards, following the /krimos "Who runs it" card mould. Facts + spine:
 * docs/copy/solutions.md, sourced from docs/krim-content.md.
 *
 * Video for Krimkar and Video KYC is deferred (no footage yet) — each card's
 * visual slot is a static, stylised mock sized to the aspect a clip would
 * later occupy, so footage can drop in with no copy change. Voice needs no
 * video, now or later.
 *
 * Server component — all substance in the rendered HTML, no client devices.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'The Krimkar app with Kira inside it, video KYC, and inbound and outbound voice — each one validated before it acts.',
  alternates: { canonical: 'https://www.krim.ai/solutions' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Solutions — Krim',
    description:
      'The Krimkar app with Kira inside it, video KYC, and inbound and outbound voice — each one validated before it acts.',
    url: 'https://www.krim.ai/solutions',
  },
}

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Lending', item: 'https://www.krim.ai/lending' },
    { '@type': 'ListItem', position: 3, name: 'Solutions', item: 'https://www.krim.ai/solutions' },
  ],
}

// ---------------------------------------------------------------- card visuals

function KrimkarMock() {
  return (
    <div className="glass overflow-hidden rounded-[var(--r-lg)] p-4">
      <div className="flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ink-3/60" />
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ink-3">Krimkar</span>
      </div>
      <div className="mt-3 space-y-2">
        <p className="ml-auto max-w-[75%] rounded-[var(--r)] rounded-tr-sm border border-white/10 bg-white/[0.03] px-3 py-1.5 font-sans text-[0.78rem] text-ink-2">
          Can I move my payment to the 5th?
        </p>
        <p className="max-w-[80%] rounded-[var(--r)] rounded-tl-sm border border-mint/20 bg-mint/[0.06] px-3 py-1.5 font-sans text-[0.78rem] text-ink">
          Done — set for the 5th, within your plan.
        </p>
      </div>
    </div>
  )
}

function VideoKycMock() {
  const steps = [
    { label: 'Identity', state: 'done' as const },
    { label: 'Document', state: 'active' as const },
    { label: 'Consent', state: 'pending' as const },
  ]
  return (
    <div className="glass overflow-hidden rounded-[var(--r-lg)] p-4">
      <div className="flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyan" />
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ink-3">Video KYC · verification</span>
      </div>
      <div className="mt-3 space-y-2">
        {steps.map((s) => (
          <div key={s.label} className="flex items-center gap-2.5">
            <span
              aria-hidden
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                s.state === 'done' ? 'bg-mint' : s.state === 'active' ? 'bg-cyan' : 'bg-ink-3/40'
              }`}
            />
            <span
              className={`font-sans text-[0.78rem] ${
                s.state === 'pending' ? 'text-ink-3' : 'text-ink-2'
              }`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function VoiceMock() {
  const bars = [40, 70, 50, 85, 60, 95, 55, 75, 45, 65]
  const rail = ['Consent', 'Hours', 'Limits', 'Do-not-call']
  return (
    <div className="glass overflow-hidden rounded-[var(--r-lg)] p-4">
      <div className="flex items-center gap-2">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-mint" />
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ink-3">Voice · call</span>
      </div>
      <div aria-hidden className="mt-3 flex h-9 items-end gap-[3px]">
        {bars.map((h, i) => (
          <span
            key={i}
            className="voice-wave-bar w-1 rounded-full bg-mint/60"
            style={{ height: `${h}%`, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {rail.map((r) => (
          <span
            key={r}
            className="rounded-full border border-mint/25 bg-mint/[0.05] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-mint"
          >
            {r}
          </span>
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- card content

type SolutionCard = {
  label: string
  h3: string
  visual: React.ReactNode
  body: React.ReactNode
  proofLine?: React.ReactNode
  chips: string[]
  href: string
  link: string
  accent?: boolean
}

const CARDS: SolutionCard[] = [
  {
    label: 'Krimkar & Kira',
    h3: 'A customer app that answers back.',
    visual: <KrimkarMock />,
    body: (
      <>
        Customers open Krimkar to check a balance, make a payment or ask for help. The advisor
        they meet there is <span className="text-mint">Kira</span>, and the same conversation
        follows them out to WhatsApp, chat or a phone call{' '}
        <span className="text-ink">without starting over</span>, in any of 50+ languages.
      </>
    ),
    chips: ['WhatsApp', 'Chat', 'Voice', 'SMS', 'Email'],
    href: '/krimkar',
    link: 'See the full Krimkar & Kira page',
  },
  {
    label: 'Video KYC',
    h3: 'Onboarding that finishes in one sitting.',
    visual: <VideoKycMock />,
    body: (
      <>
        Identity is verified over video, documents are processed and{' '}
        <span className="text-mint">validated</span> against the market&rsquo;s rules, and every
        step lands on the audit trail — a check that runs two to four days today can move to{' '}
        <span className="text-mint">under thirty minutes</span>.
      </>
    ),
    chips: ['Identity', 'Documents', 'Consent', 'Audit trail'],
    href: '/lending',
    link: 'See where onboarding sits in the lifecycle',
  },
  {
    label: 'Voice',
    h3: 'Every call cleared before it rings.',
    visual: <VoiceMock />,
    body: (
      <>
        <span className="text-ink">Vox-Out</span> makes the calls across onboarding, servicing,
        collections, hardship and retention. <span className="text-ink">Vox-In</span> answers
        them, settles payment questions, and hands off disputes or a hardship case to a person
        with the whole conversation attached.{' '}
        <span className="text-mint">Nothing dials until</span> consent, calling hours, contact
        limits and the do-not-call list have cleared, in any of 50+ languages.
      </>
    ),
    proofLine: (
      <>
        Average speed of answer falls from 95 seconds to <span className="text-mint">12</span>.
      </>
    ),
    chips: ['Outbound', 'Inbound', 'Warm transfer', 'Transcribed'],
    href: '/krimos/karta',
    link: 'Meet the voice co-workers',
    accent: true,
  },
]

export default function SolutionsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader />
      <main className="relative z-10">
        {/* ════════════════════ 1 · Hero ════════════════════ */}
        <Section className="!pt-24">
          <div className="mx-auto max-w-[760px] text-center">
            <Reveal>
              <Eyebrow>Where it meets a person</Eyebrow>
              <h1 className="mt-5 font-serif text-display-hero text-ink">
                The side of Krim a customer can <span className="text-ink">see</span>.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mx-auto mt-7 max-w-[54ch] font-sans text-body-lg text-ink-2">
                The app they hold, the verification they finish in one sitting, the call that
                clears every rule before it rings.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
                <CTA href="/contact">Book a demo</CTA>
                <CTA href="/krimos" variant="secondary">
                  See how it works
                </CTA>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ════════════════════ 2 · The three surfaces ════════════════════ */}
        <Section hairline>
          <Reveal>
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>In their hands</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Whatever they touch, the same rules hold.
              </h2>
              <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
                An app, a verification, a phone call. Each one runs on the same runtime,{' '}
                <span className="text-mint">clears the same gate</span> before it acts, and lands
                on <span className="text-mint">the same record</span>.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CARDS.map((c, i) => (
              <Reveal key={c.label} delay={(i % 3) * 0.08}>
                <Link
                  href={c.href}
                  className="glass lume group flex h-full flex-col p-7 outline-none focus-visible:border-mint md:p-8"
                  style={c.accent ? { borderColor: 'rgba(0,255,178,0.35)' } : undefined}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint/85">
                    {c.label}
                  </span>
                  <h3 className="mt-2 font-serif text-[1.4rem] leading-tight text-ink transition-colors group-hover:text-mint">
                    {c.h3}
                  </h3>
                  <div className="mt-5">{c.visual}</div>
                  <p className="mt-5 flex-1 font-sans text-body text-ink-2">{c.body}</p>
                  {c.proofLine && (
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-3">
                      {c.proofLine}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {c.chips.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-2"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-baseline gap-2 font-sans text-[14.5px] text-mint">
                    <span className="underline-offset-4 group-hover:underline">{c.link}</span>
                    <span aria-hidden className="transition-transform duration-fast group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ════════════════════ 3 · Close ════════════════════ */}
        <Section hairline>
          <Reveal>
            <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                Watch it handle a customer, start to finish.
              </h2>
              <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
                We will run it on the systems you already have: a customer onboarded, a question
                answered in the app, a call placed{' '}
                <span className="text-mint">inside every rule</span>.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <CTA href="/contact">Book a demo</CTA>
                <CTA href="/krimos" variant="secondary">
                  See how it works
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
