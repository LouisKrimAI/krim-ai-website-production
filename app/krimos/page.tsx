/**
 * /krimos — the hub. Answers a buyer's questions in order: what it is (hero),
 * what it does (the end-to-end horizon, shared with the homepage), what's
 * inside (the stack — every row is its own doorway), who uses it (the roles),
 * why adopt it (impact), then the ask. Concise and punchy — the layer pages
 * carry the depth. Design DNA from docs/HOUSE-STYLE.md; facts: docs/krim-content.md.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import PlatformBackdrop from '@/components/PlatformBackdrop'
import Reveal from '@/components/Reveal'
import PlatformLayers from '@/components/home/PlatformLayers'
import LoanMeridian from '@/components/home/LoanMeridian'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'

export const metadata: Metadata = {
  title: 'KrimOS',
  description:
    'KrimOS is the agent operating system for lending: AI co-workers run the whole loan, every action validated before it fires, inside your own perimeter.',
  alternates: { canonical: 'https://www.krim.ai/krimos' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'KrimOS — the agent operating system for lending',
    description:
      'AI co-workers that run the whole loan, from first enquiry to final payoff — every action validated before it fires, inside your own perimeter.',
    url: 'https://www.krim.ai/krimos',
  },
}

const DEMO_HREF = '/contact'

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'KrimOS', item: 'https://www.krim.ai/krimos' },
  ],
}

const softwareLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'KrimOS',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Operating system for lending',
  operatingSystem: 'Sovereign on-prem, Hybrid, Managed SaaS',
  publisher: { '@type': 'Organization', name: 'Krim', url: 'https://www.krim.ai' },
  description:
    'KrimOS is the agent operating system for lending: AI co-workers whose every action is validated before it executes, and that learn from every outcome, inside the institution’s own perimeter.',
  featureList: [
    'Pre-execution validation: Krim-Nyāya, 33 validators',
    '500+ validated, credit-native action primitives (Kriya, 20+ domains)',
    'AI co-workers (Karta) that run the lending lifecycle across the contact centre and back office, composed from validated primitives',
    'One runtime that validates every co-worker action before it executes and learns from every recorded outcome (Kendra)',
    'Kovida — the world lending model at the foundation: the model of how a lending operation behaves, sharpening on the outcomes your own operation records, deployment by deployment',
    'A staff twin teams talk to in plain language (Kula) in the Kupa Desk workspace, and a customer advisor (Kira)',
    'Immutable, metered audit trail (Krim-Ledger, Krim Work Units)',
    'Sovereign deployment: on-prem, hybrid or managed',
    'Integrates with credit bureaus, account aggregators, KYC, payments, NACH and e-sign; a lender’s own credentials go live only after a second person approves that exact configuration; bulk data by secure SFTP',
    'No-code studios: Agent Studio, Strategy Studio, Kriya Studio, Campaign Builder, Social Studio',
  ],
  offers: { '@type': 'Offer', availability: 'https://schema.org/InStock', url: 'https://www.krim.ai/krimos' },
}

// Who on your team touches KrimOS, and where they meet it. Answers the buyer's
// "what will I use it for / who uses it" in one glance; the Studios live inside
// the builders' seat rather than in a section of their own (density).
type Role = { who: string; surface: string; body: string; href: string; link: string; tags?: string[] }
const ROLES: Role[] = [
  {
    who: 'Ops & service teams',
    surface: 'Kula',
    body: 'Direct the work in plain language. Kupa Desk, the workspace it lives in, keeps every co-worker and every queue in view.',
    href: '/krimos/kula',
    link: 'Meet Kula',
  },
  {
    who: 'Risk, compliance & audit',
    surface: 'Validated, and on the record',
    body: 'Every action clears the gate before it fires and lands on an immutable trail, so inspections are answered from evidence that is already there.',
    href: '/krimos/kendra',
    link: 'See how it validates',
  },
  {
    who: 'Your builders',
    surface: 'The Studios',
    body: 'Compose co-workers, write decision logic and ship compliant content from no-code studios, all wired to the same validated runtime.',
    href: '/krimos/karta',
    link: 'Build a co-worker',
    tags: ['Agent', 'Strategy', 'Kriya', 'Campaign', 'Social'],
  },
  {
    who: 'Your customers',
    surface: 'Kira',
    body: 'One advisor that remembers every conversation, across every channel, in the app your customers already hold.',
    href: '/kira',
    link: 'See the customer app',
  },
]

// What adopting KrimOS changes — lending, end to end.
const IMPACTS: [string, string][] = [
  [
    'Automate the work you couldn’t risk before',
    'The operations you kept manual, because one mistake is a compliance event, can run on AI once the gate clears each action first.',
  ],
  [
    'Compliance is built into how the work runs',
    'Validation moves in front of the action and the evidence is complete by construction, so audits and inspections are answered from a record that is already there.',
  ],
  [
    'Cost-to-serve falls as it learns',
    'Every validated outcome makes the next one sharper. The same team handles more, and the operation gets more efficient the longer it runs.',
  ],
  [
    'Serve more people, to the same standard',
    'Lower the cost and risk of running operations at scale and good service reaches further: more customers, more cases, the same accountable bar.',
  ],
]

export default function PlatformPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareLd) }} />
      <SiteHeader />
      <PlatformBackdrop />
      <main className="relative z-10">
        {/* ---- 1 · Hero: what it is, in one breath ---- */}
        <Section className="!pt-24">
          <div className="mx-auto max-w-[1000px] text-center">
            <Reveal ground>
              <Eyebrow>KrimOS</Eyebrow>
              <h1 className="mt-5 font-serif text-display-hero text-ink">
                {/* "safe lending operations" until 2026-12-02. "Safe lending" is
                    prudential language the docs bar in three places (see
                    WORLD-LENDING-MODEL-THESIS §155, "never 'safe'"); it reads as a
                    claim about credit quality and borrower outcomes. Matches the
                    owner-set homepage lockup now. */}
                The agent operating system for{' '}
                <span className="text-grad-carved">lending</span>.
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[58ch] font-sans text-body-lg text-ink-2">
                AI co-workers run the whole loan. Every action is{' '}
                <span className="text-mint">checked before it fires</span>, and the system gets
                sharper from every outcome it records — all inside your own perimeter.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/krimos/kendra" variant="secondary">
                  See how it validates
                </CTA>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ---- 2 · What it does: the whole loan, end to end (shared horizon) ---- */}
        {/* The deep lifecycle instrument. It lived on the homepage, where it
            redrew a scene the homepage had already shown; here it earns its
            depth, because this is the page a reader opens to understand what
            KrimOS actually does at each stage. It carries its own header. */}
        <LoanMeridian />

        {/* ---- 3 · What's inside: the stack (deck order, Kovida at the
                foundation) + the doorways ---- */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>What&rsquo;s inside</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                One stack, from the model to the apps.
              </h2>
              <p className="mx-auto mt-6 max-w-[62ch] font-sans text-body-lg text-ink-2">
                KrimOS puts a runtime under every action a co-worker takes, all the way up to the
                advisor your customers meet. That depth is what lets it{' '}
                <span className="text-mint">run regulated work</span>, where a wrong move is a
                compliance event.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-14 flex justify-center">
              <PlatformLayers />
            </div>
          </Reveal>

          <Reveal delay={0.2} ground>
            <p className="mt-8 text-center font-mono text-label-micro uppercase tracking-[0.2em] text-ink-2">
              Every layer opens its own page
            </p>
          </Reveal>
        </Section>

        {/* ---- 4 · Who runs it: the seats your people work from ---- */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow>Who runs it</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Built for everyone who touches a loan.
              </h2>
              <p className="mx-auto mt-6 max-w-[56ch] font-sans text-body-lg text-ink-2">
                Your teams keep the controls, your builders shape the work, your customers get a
                straight answer. <span className="text-mint">All on one validated runtime</span>.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {ROLES.map((r, i) => (
              <Reveal key={r.who} delay={(i % 2) * 0.08}>
                <Link
                  href={r.href}
                  className="glass lume group flex h-full flex-col p-7 outline-none focus-visible:border-mint focus-visible:ring-2 focus-visible:ring-[color:var(--focus)] md:p-8"
                >
                  <span className="font-mono text-label-micro uppercase tracking-[0.2em] text-mint/85">{r.who}</span>
                  <h3 className="mt-2 font-serif text-display-4 text-ink transition-colors group-hover:text-mint">
                    {r.surface}
                  </h3>
                  <p className="mt-3 flex-1 font-sans text-body text-ink-2">{r.body}</p>
                  {r.tags && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {r.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-ink/10 bg-ink/[0.03] px-3 py-1 font-mono text-label-micro uppercase tracking-[0.14em] text-ink-2"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <span className="mt-6 inline-flex items-baseline gap-2 font-sans text-body-sm text-mint">
                    <span className="underline-offset-4 group-hover:underline">{r.link}</span>
                    <span aria-hidden className="transition-transform duration-fast group-hover:translate-x-0.5">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 5 · Why adopt it: what changes for the business ---- */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[720px] text-center">
              <Eyebrow tone="mint">Why adopt KrimOS</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                The work you kept manual starts running.
              </h2>
              <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
                Caution was the only reason it stayed manual. Costs fall as the system learns,
                and more borrowers get a straight answer the first time.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {IMPACTS.map(([title, body], i) => (
              <Reveal key={title} delay={(i % 2) * 0.08}>
                <div className="glass lume flex h-full flex-col p-7 md:p-8">
                  <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/70" />
                  <h3 className="mt-6 font-serif text-display-4 text-ink">{title}</h3>
                  <p className="mt-3 flex-1 font-sans text-body text-ink-2">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ---- 6 · Close ---- */}
        <Section hairline>
          <Reveal>
            <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                See it run <span className="text-grad">your lending</span>.
              </h2>
              <p className="mx-auto mt-5 max-w-[46ch] font-sans text-body-lg text-ink-2">
                Cheaper to run, faster to serve, and a record a regulator can read on demand.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/lending" variant="secondary">
                  See it in lending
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
