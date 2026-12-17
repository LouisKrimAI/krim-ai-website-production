/**
 * /solutions — the demo menu. Where /krimos sells the engine and
 * /loan-products sells the breadth, this page sells only what can be put on a
 * screen in front of a buyer. That is the page's whole discipline: if it
 * cannot be shown, it does not belong here.
 * Facts: docs/copy/solutions.md §6, docs/krim-content.md, and
 * KRIMOS_CAPABILITIES_OVERVIEW.md checked against
 * docs/internal/krimos-deck-vs-build.md for what is actually built.
 *
 * Structure: six full-width showcases, each a tinted glass `.hue-panel` (the
 * house peer-set pattern, components/home/TrustPillars.tsx) with a crafted
 * visual on one side and the story on the other, alternating down the page;
 * then the twelve surfaces, grouped by who touches them.
 *
 * Identity hues, chosen so no two adjacent bands repeat: borrower app ice,
 * Kira cyan, Video KYC gold, Voice mint, console azure, field gold. Voice
 * carries the page's mint because its whole claim is clearance ("every call
 * cleared before it rings"); the field panel takes gold because HOUSE-STYLE
 * §2 gives gold to boundary/exception, which is its entire argument.
 *
 * 2026-12-16: the field app was added. The hero and the showcase intro both
 * promised "the visit at the door" and the tier then showed only desks and
 * phones, so the page had been writing a cheque it never cashed.
 *
 * 2026-10-15: expanded from three customer-facing surfaces to eight. The
 * Kupa Desk was the largest built thing on the platform and a buyer
 * could not previously tell it existed.
 *
 * Claims checked against krim-ai-platform `origin/GTM`, not just website docs:
 *  - Voice: COMM_MAKE_CALL (kriya/domains/communication.ts) pre-validates
 *    calling hours, not-deceased, not-bankruptcy, not-cease-and-desist,
 *    not-attorney-represented, a contact-frequency limit, and dials through the
 *    mandatory OutboundCallPolicyGate (DNC + window/cap/opt-in, REFER when the
 *    policy is absent); a call with no script is refused.
 *  - Say "opt-in", never "consent": data-protection consent is captured and
 *    advisory, what is enforced is channel opt-in (memory: not-claimable list).
 *  - Video KYC is a mandatory onboarding document on every product
 *    (LoanProductService MANDATORY_KYC_DOCS). No liveness, face-match or ID
 *    capture claims: none are sourced.
 *  - Numbers are modelled impact-table figures (none is measured yet), tagged
 *    "Modelled" beside each and framed under the panels.
 *  - docs/internal/krimos-deck-vs-build.md (GTM code read, 2026-09-21) is the
 *    authority on what is built. Per it: Nyāya blocks only agent/copilot
 *    paths, while calls and messages have their OWN blocking gates, so never
 *    say an app, a KYC check and a call "clear the same gate"; voice covers 11
 *    languages and Kira in the app English + Hindi, so no "50+"; website chat
 *    and free-form AI WhatsApp replies are not built; Kira cannot make a
 *    payment or change terms (capability map), so its mock only reads the
 *    account and sets a reminder. The voice AI itself lives in the separate
 *    krim-telephony-api repo, not yet checked: the Voice line is scoped to calls
 *    "the platform places".
 *
 * The mocks are decorative (aria-hidden): every fact is in the text column.
 * Server component, no client island.
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, CTA } from '@/components/ui'
import { SURFACES, FAMILIES, type SurfaceFamily } from '@/lib/surfaces'

export const metadata: Metadata = {
  title: 'Solutions',
  description:
    'KrimOS runs the borrower’s app, video KYC, voice, the desk your staff work from and the officer at the door — every action proved against your policy before it happens.',
  alternates: { canonical: 'https://www.krim.ai/solutions' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Solutions — Krim · Safe Superintelligence',
    description:
      'KrimOS runs the borrower’s app, video KYC, voice, the desk your staff work from and the officer at the door — every action proved against your policy before it happens.',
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

// ───────────────────────────────────────────────────────────── the visuals
// Each sits inside its panel and inherits the panel's --rgb hue. A soft pool
// of that hue behind the device lifts it off the glass.

function HueGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
      style={{ background: 'radial-gradient(closest-side, rgba(var(--rgb), 0.2), transparent)' }}
    />
  )
}

function BorrowerApp() {
  const rows = [
    { k: 'Next payment', v: '₹14,280 · 5 Nov' },
    { k: 'Outstanding', v: '₹3,12,450' },
    { k: 'Mandate', v: 'Active' },
  ]
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[340px]">
      <HueGlow />
      <div className="relative rounded-[40px] border border-ink/15 bg-ink/[0.04] p-2.5 shadow-[0_40px_80px_-30px_rgb(var(--shadow-rgb)_/_0.9)] backdrop-blur-xl">
        <div className="overflow-hidden rounded-[32px] border border-ink/[0.06] bg-[rgb(var(--pane-rgb)_/_0.92)]">
          <div className="mx-auto mt-2.5 h-[18px] w-24 rounded-full bg-black/70" />
          <div className="px-5 pb-5 pt-4">
            <p className="font-mono text-label-micro uppercase text-ink-3">Your loan</p>
            <p className="mt-2 font-serif text-display-4 leading-none text-ink">Personal · 36 mo</p>
            <div className="mt-4 flex flex-col gap-px overflow-hidden rounded-[14px] border border-ink/[0.08]">
              {rows.map((r) => (
                <div key={r.k} className="flex items-center justify-between bg-[var(--fill-weak)] px-3.5 py-2.5">
                  <span className="font-sans text-[12.5px] text-ink-3">{r.k}</span>
                  <span className="font-sans text-[12.5px] text-ink">{r.v}</span>
                </div>
              ))}
            </div>
            <div
              className="mt-4 rounded-[14px] px-4 py-3 text-center font-sans text-[13.5px] font-medium"
              style={{ background: 'rgb(var(--c-cta))', color: 'rgb(var(--c-on-cta))' }}
            >
              Pay now
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {['Schedule', 'Documents', 'Help'].map((t) => (
                <span
                  key={t}
                  className="rounded border border-ink/[0.08] bg-[var(--fill-weak)] py-2 text-center font-sans text-[11.5px] text-ink-2"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ConsoleFrame() {
  const rail = ['Copilot', 'Credit', 'Collections', 'Contact centre', 'Compliance', 'Risk']
  const queue = [
    { n: 'Rate mismatch held', m: 'Awaiting credit officer', hot: true },
    { n: 'Disbursal · four eyes', m: 'Second approver needed', hot: false },
    { n: 'Hardship request', m: 'Routed to care', hot: false },
  ]
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[520px]">
      <HueGlow />
      <div className="relative overflow-hidden rounded-xl border border-ink/[0.12] bg-[rgb(var(--pane-rgb)_/_0.92)] shadow-[0_40px_80px_-30px_rgb(var(--shadow-rgb)_/_0.9)] backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-ink/[0.08] px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="ml-2 font-mono text-label-micro uppercase text-ink-3">Kupa Desk</span>
        </div>
        <div className="grid grid-cols-[108px_1fr]">
          <div className="flex flex-col gap-0.5 border-r border-ink/[0.08] p-2.5">
            {rail.map((r, i) => (
              <span
                key={r}
                className="rounded-[8px] px-2 py-1.5 font-sans text-[11.5px]"
                style={
                  i === 0
                    ? { background: 'rgba(var(--rgb),0.12)', color: 'rgb(var(--c-text))' }
                    : { color: 'rgb(var(--c-text-3))' }
                }
              >
                {r}
              </span>
            ))}
          </div>
          <div className="p-3.5">
            <div className="flex flex-col gap-2">
              {queue.map((q) => (
                <div
                  key={q.n}
                  className="rounded border px-3 py-2.5"
                  style={
                    q.hot
                      ? { borderColor: 'rgba(var(--gold-rgb),0.4)', background: 'rgba(var(--gold-rgb),0.07)' }
                      : { borderColor: 'var(--ctl-brd)', background: 'var(--fill-weak)' }
                  }
                >
                  <p className="font-sans text-[12.5px] text-ink">{q.n}</p>
                  <p className="mt-0.5 font-sans text-[11px] text-ink-3">{q.m}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded border border-ink/[0.08] bg-[var(--fill-weak)] px-3 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'rgb(var(--rgb))' }} />
              <span className="font-sans text-[11.5px] text-ink-3">Ask Kula to build a plan…</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function KiraPhone() {
  const thread = [
    { from: 'you', text: 'When’s my next payment due?', done: false },
    { from: 'kira', text: 'On the 5th. Your auto-debit is set up for it.', done: false },
    { from: 'you', text: 'Can you remind me the day before?', done: false },
    { from: 'kira', text: 'Done. You’ll get a reminder on the 4th.', done: true },
  ]
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[340px]">
      <HueGlow />
      <div className="relative rounded-[40px] border border-ink/15 bg-ink/[0.04] p-2.5 shadow-[0_40px_80px_-30px_rgb(var(--shadow-rgb)_/_0.9)] backdrop-blur-xl">
        <div className="overflow-hidden rounded-[32px] border border-ink/[0.06] bg-[rgb(var(--pane-rgb)_/_0.92)]">
          <div className="mx-auto mt-2.5 h-[18px] w-24 rounded-full bg-black/70" />
          <div className="flex items-center gap-3 border-b border-ink/[0.06] px-5 pb-3.5 pt-4">
            <span
              className="h-10 w-10 shrink-0 rounded-full"
              style={{ background: 'radial-gradient(circle at 35% 30%, rgba(var(--rgb),0.95), rgba(var(--rgb),0.25))' }}
            />
            <div className="min-w-0">
              <p className="font-sans text-[14px] font-medium text-ink">Kira</p>
              <p className="flex items-center gap-1.5 font-sans text-[11px] text-ink-3">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Kira advisor
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2.5 px-4 pb-4 pt-4">
            {thread.map((m, i) =>
              m.from === 'you' ? (
                <p
                  key={i}
                  className="ml-auto max-w-[80%] rounded-lg rounded-br-[5px] bg-ink/[0.08] px-4 py-2.5 font-sans text-[13.5px] leading-snug text-ink-2"
                >
                  {m.text}
                </p>
              ) : (
                <p
                  key={i}
                  className="max-w-[84%] rounded-lg rounded-bl-[5px] border px-4 py-2.5 font-sans text-[13.5px] leading-snug text-ink"
                  style={
                    m.done
                      ? { borderColor: 'rgba(var(--mint-rgb),0.35)', background: 'rgba(var(--mint-rgb),0.08)' }
                      : { borderColor: 'var(--ctl-brd)', background: 'var(--fill-weak)' }
                  }
                >
                  {m.text}
                </p>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function KycFrame() {
  const steps = [
    { label: 'Identity', state: 'done' },
    { label: 'Documents', state: 'active' },
    { label: 'Consent recorded', state: 'next' },
  ] as const
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[470px]">
      <HueGlow />
      <div className="relative overflow-hidden rounded-xl border border-ink/[0.12] bg-[rgb(var(--pane-rgb)_/_0.9)] shadow-[0_40px_80px_-30px_rgb(var(--shadow-rgb)_/_0.9)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-ink/[0.06] px-5 py-3">
          <span className="font-mono text-label-micro uppercase tracking-[0.16em] text-ink-2">Video KYC</span>
          <span
            className="flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-label-micro uppercase tracking-[0.14em]"
            style={{ color: 'rgb(var(--rgb))', background: 'rgba(var(--rgb),0.1)' }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'rgb(var(--rgb))' }} />
            In session
          </span>
        </div>
        {/* the call: an abstract figure, never a face */}
        <div
          className="relative aspect-[16/10]"
          style={{ background: 'radial-gradient(90% 80% at 50% 40%, rgba(var(--rgb),0.12), rgb(var(--pane-rgb) / 0.95) 70%)' }}
        >
          <div className="absolute left-1/2 top-[26%] h-[26%] w-[16%] -translate-x-1/2 rounded-full blur-sm" style={{ background: 'linear-gradient(to bottom, rgba(var(--rgb),0.3), rgba(var(--rgb),0.06))' }} />
          <div className="absolute bottom-0 left-1/2 h-[30%] w-[46%] -translate-x-1/2 rounded-t-[999px] blur-sm" style={{ background: 'linear-gradient(to bottom, rgba(var(--rgb),0.22), rgba(var(--rgb),0.03))' }} />
          {['left-[18%] top-[14%] border-l border-t', 'right-[18%] top-[14%] border-r border-t', 'bottom-[10%] left-[18%] border-b border-l', 'bottom-[10%] right-[18%] border-b border-r'].map((pos) => (
            <span
              key={pos}
              className={`absolute h-7 w-7 rounded-[3px] ${pos}`}
              style={{ borderColor: 'rgba(var(--rgb),0.7)' }}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-px bg-ink/[0.06] sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.label} className="flex items-center gap-2 bg-[rgb(var(--pane-rgb)_/_0.96)] px-3.5 py-3">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-label-micro ${
                  s.state === 'done'
                    ? 'bg-cta text-on-cta'
                    : s.state === 'active'
                      ? 'border border-cyan text-cyan'
                      : 'border border-ink/20'
                }`}
              >
                {s.state === 'done' ? '✓' : ''}
              </span>
              <span className={`font-sans text-[11.5px] leading-tight ${s.state === 'next' ? 'text-ink-3' : 'text-ink-2'}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function VoiceCall() {
  const checks = ['Calling hours', 'Contact limit', 'Do-not-call', 'Opt-in']
  // a deterministic waveform, so server and client render the same bars
  const bars = Array.from({ length: 34 }, (_, i) => 28 + Math.round(52 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))))
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[470px]">
      <HueGlow />
      <div className="relative overflow-hidden rounded-xl border border-ink/[0.12] bg-[rgb(var(--pane-rgb)_/_0.9)] p-6 shadow-[0_40px_80px_-30px_rgb(var(--shadow-rgb)_/_0.9)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-sans text-[15px] font-medium text-ink">Outbound call</p>
            <p className="font-mono text-label-micro uppercase tracking-[0.14em] text-ink-3">Collections · day 14</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-mint/10 px-2.5 py-1 font-mono text-label-micro uppercase tracking-[0.14em] text-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Cleared to dial
          </span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {checks.map((c) => (
            <div key={c} className="flex items-center gap-2 rounded border border-ink/[0.07] bg-ink/[0.025] px-3 py-2">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-mint/90 text-label-micro text-on-mint">✓</span>
              <span className="font-sans text-[12px] text-ink-2">{c}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex h-16 items-end justify-between gap-[3px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="voice-wave-bar w-full rounded-full bg-gradient-to-t from-ink/10 to-ink/45"
              style={{ height: `${h}%`, animationDelay: `${(i % 9) * 0.14}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function FieldVisit() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[340px]">
      <HueGlow />
      <div className="relative rounded-[40px] border border-ink/15 bg-ink/[0.04] p-2.5 shadow-[0_40px_80px_-30px_rgb(var(--shadow-rgb)_/_0.9)] backdrop-blur-xl">
        <div className="overflow-hidden rounded-[32px] border border-ink/[0.06] bg-[rgb(var(--pane-rgb)_/_0.92)]">
          <div className="mx-auto mt-2.5 h-[18px] w-24 rounded-full bg-black/70" />
          <div className="flex items-center justify-between border-b border-ink/[0.06] px-5 pb-3.5 pt-4">
            <div className="min-w-0">
              <p className="font-mono text-label-micro uppercase text-ink-3">Visit 3 of 7</p>
              <p className="mt-1 font-sans text-[14px] font-medium text-ink">Account 44812</p>
            </div>
            {/* gold, not mint: every other visual on this page shows a cleared
                state. This is the one that shows a refusal. */}
            <span
              className="flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-label-micro uppercase tracking-[0.14em]"
              style={{ color: 'rgb(var(--rgb))', background: 'rgba(var(--rgb),0.1)' }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'rgb(var(--rgb))' }} />
              On device
            </span>
          </div>
          <div className="px-5 pb-5 pt-4">
            <p className="font-mono text-label-micro uppercase text-ink-3">Settlement offered</p>
            <p className="mt-2 font-serif text-display-4 leading-none text-ink">₹48,000</p>
            {/* the one moment on this page where the gate refuses */}
            <div
              className="mt-4 rounded-[14px] border px-4 py-3"
              style={{ borderColor: 'rgba(var(--rgb),0.4)', background: 'rgba(var(--rgb),0.08)' }}
            >
              <p className="font-sans text-[13.5px] font-medium leading-snug text-ink">
                Above your authority
              </p>
              <p className="mt-1 font-sans text-[12.5px] leading-snug text-ink-2">
                Your cap on this account is ₹35,000. Send it to Recovery for approval.
              </p>
            </div>
            <div className="mt-3 flex flex-col gap-px overflow-hidden rounded-[14px] border border-ink/[0.08]">
              {[
                ['Visit', 'Geo-stamped 11:04'],
                ['Contact hours', 'Within policy'],
                ['Evidence', 'Written to the ledger'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between bg-[var(--fill-weak)] px-3.5 py-2.5">
                  <span className="font-sans text-[12.5px] text-ink-3">{k}</span>
                  <span className="font-sans text-[12.5px] text-ink">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ───────────────────────────────────────────────────────────── the stories

type Showcase = {
  key: string
  hue: string
  label: string
  title: string
  body: React.ReactNode
  /** defaults to "Modelled". The field panel shows an enforcement guarantee
   *  rather than a projection: krim-content.md has no field-specific before/after
   *  figure, and every number it does carry is a CONTACT rate (contact centre and
   *  strategy), which under a field panel would read as a visit measurement. */
  /** product codename from the owner decks, shown beside the functional label.
   *  NEVER promote one to a heading: the apps ship in the lender’s own livery,
   *  so the functional label is what a buyer scans for. */
  codename?: string
  kicker?: string
  stat: { value: string; label: string }
  href: string
  link: string
  visual: React.ReactNode
}

const SHOWCASES: Showcase[] = [
  {
    key: 'app',
    hue: 'var(--ice-rgb)',
    label: 'The borrower app',
    codename: 'K-Cash',
    title: 'The borrower never has to go anywhere else.',
    body: (
      <>
        Customers apply, verify themselves, and then keep the loan in the
        same place: the next payment, the schedule, every document, and a{' '}
        <span className="text-ink">grievance route that goes on the record</span>. On the web and
        on mobile, carrying <span className="text-ink">your brand, not ours</span>, with everything
          the borrower signed visible in one place.
      </>
    ),
    stat: { value: '41%', label: 'of leads become applications, from 28%' },
    href: '/lending',
    link: 'See the lifecycle it runs on',
    visual: <BorrowerApp />,
  },
  {
    key: 'kira',
    hue: 'var(--cyan-rgb)',
    label: 'Kira',
    title: 'An advisor that reads the account before it answers.',
    body: (
      <>
        The advisor they meet in the app is <span className="text-ink">Kira</span>. It sets a
        reminder, starts a hardship request, raises a grievance, and{' '}
        <span className="text-ink">hands them to a person</span> when they need one.
      </>
    ),
    stat: { value: '2 in 3', label: 'servicing contacts resolved with no human touch' },
    href: '/kira',
    link: 'See the full Kira page',
    visual: <KiraPhone />,
  },
  {
    key: 'kyc',
    hue: 'var(--gold-rgb)',
    label: 'Video KYC',
    title: 'Onboarding that finishes in one sitting.',
    body: (
      <>
        Customers verify themselves on a video call with your own officer while their documents
        are <span className="text-ink">checked behind it</span>, so onboarding ends on the first
        attempt.
      </>
    ),
    stat: { value: 'Under 30 min', label: 'to verify a customer, from two to four days' },
    href: '/lending',
    link: 'See where onboarding sits in the lifecycle',
    visual: <KycFrame />,
  },
  {
    key: 'voice',
    hue: 'var(--mint-rgb)',
    label: 'Voice',
    title: 'Every call cleared before it rings.',
    body: (
      <>
        Krim&rsquo;s voice co-workers call out and pick up. Every outbound call the
        platform places clears calling hours, contact limits, the do-not-call list and the
        customer&rsquo;s opt-in first, and{' '}
        <span className="text-ink">if a rule hasn&rsquo;t been set, the call doesn&rsquo;t go out</span>.
      </>
    ),
    stat: { value: '12 seconds', label: 'average speed of answer, from 95 seconds' },
    href: '/krimos/karta',
    link: 'Meet the voice co-workers',
    visual: <VoiceCall />,
  },
  {
    key: 'console',
    hue: 'var(--azure-rgb)',
    label: 'Kupa Desk',
    title: 'One desk for the whole book.',
    body: (
      <>
        <span className="text-ink">Kupa Desk</span> puts credit, collections, the contact centre,
        finance, compliance and risk behind one login. Staff land on{' '}
        <span className="text-mint">Kula</span>, their twin, and ask in plain
        language;{' '}
        <span className="text-ink">the work comes back as a plan to approve</span>. Calls, queues,
        approvals and the record all sit in the same place.
      </>
    ),
    stat: { value: '1.8×', label: 'the volume, with the same team' },
    href: '/krimos/kula',
    link: 'See the staff workspace',
    visual: <ConsoleFrame />,
  },
  {
    key: 'field',
    hue: 'var(--gold-rgb)',
    label: 'The field app',
    codename: 'K-Mile',
    title: 'Nothing at the door happens off the record.',
    body: (
      <>
        The officer&rsquo;s app does three jobs: collecting on a visit, verifying an address and
        valuing a vehicle, each with its own authority. The settlement limit is set per officer
        and <span className="text-ink">enforced on the device</span>, and the conduct rules travel
        with it, under your own brand. What happens at the door lands in the same record as the rest
          of the account.
      </>
    ),
    kicker: 'Enforced',
    stat: { value: 'Every visit', label: 'geo-stamped, inside contact hours, under the officer’s cap' },
    href: '/krimos/kendra',
    link: 'See what enforces the limit',
    visual: <FieldVisit />,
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
            <Reveal ground>
              <Eyebrow>Every place the work happens</Eyebrow>
              <h1 className="mt-5 font-serif text-display-hero text-ink">
                <span className="sm:block">Every hand on the loan</span>{' '}
                <span className="sm:block">works from <span className="text-grad-carved">one record</span>.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Whoever picks up a customer&rsquo;s file sees what they were told,{' '}
                <span className="text-ink">what was offered and what was refused</span>.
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

        {/* ════════════════════ 1b · Permission to be broad ════════════════════
                The gate goes FIRST and short. Everything below is breadth, and a
                reader will categorise it in seconds — as a feature catalogue
                unless they already know why one vendor is allowed to touch this
                much. No gate language appears again until the closer. */}
        <Section pad="tight">
          <Reveal ground>
            <div className="mx-auto max-w-[680px] text-center">
              <p className="font-sans text-body-lg text-ink-2">
                A lender can only let software touch this much of the work if{' '}
                <span className="text-ink">every move is proved against policy before it happens</span>.
                That is why one system can run the borrower&rsquo;s app, the officer&rsquo;s queue
                and the visit at the door.
              </p>
            </div>
          </Reveal>
        </Section>

        {/* ════════════════════ 2 · The showcases ════════════════════ */}
        <Section hairline className="!pt-20">
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>From the app to the doorstep</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Whatever anyone touches, your rules hold.
              </h2>
              <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
                Your borrowers, your staff and your field officers each touch a different screen.
                Underneath, <span className="text-mint">one runtime, one record</span>.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 flex flex-col gap-8 lg:gap-12">
            {SHOWCASES.map((s, i) => {
              const flip = i % 2 === 1
              const link = (extra: string) => (
                <Link
                  href={s.href}
                  className={`group mt-8 min-h-[44px] items-center gap-2 font-sans text-body text-ink underline-offset-4 hover:underline ${extra}`}
                >
                  {s.link}
                  <span
                    aria-hidden
                    className="hue-text transition-transform duration-fast group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              )
              return (
                <Reveal key={s.key}>
                  <article
                    aria-labelledby={`sol-${s.key}`}
                    className="hue-panel"
                    style={
                      {
                        ['--rgb' as string]: s.hue,
                        ['--wash' as string]: s.key === 'kyc' ? '0.1' : '0.15',
                        ['--wash-x' as string]: flip ? '100%' : '0%',
                      } as React.CSSProperties
                    }
                  >
                    <div className="hue-inner grid items-center gap-12 p-6 md:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
                      <div className={flip ? 'lg:order-2' : ''}>
                        <span aria-hidden className="hue-bar" />
                        <p className="hue-text mt-6 font-mono text-eyebrow uppercase">
                            {s.label}
                            {s.codename ? (
                              <span className="ml-2.5 text-ink-3">{s.codename}</span>
                            ) : null}
                          </p>
                        <h3 id={`sol-${s.key}`} className="mt-4 font-serif text-display-3 text-ink">
                          {s.title}
                        </h3>
                        <p className="mt-5 max-w-[48ch] font-sans text-body text-ink-2 md:text-body-lg">
                          {s.body}
                        </p>

                        <div className="mt-8 border-t border-ink/[0.08] pt-6">
                          <p className="font-mono text-label-micro uppercase tracking-[0.16em] text-ink-3">
                            {s.kicker ?? 'Modelled'}
                          </p>
                          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                            <p className="hue-text font-serif text-display-2 font-normal leading-none">
                              {s.stat.value}
                            </p>
                            <p className="font-sans text-body text-ink-2">{s.stat.label}</p>
                          </div>
                        </div>

                        {/* desktop: the link ends the story; on phones it follows the visual */}
                        {link('hidden lg:inline-flex')}
                      </div>

                      <div className={flip ? 'lg:order-1' : ''}>
                        {s.visual}
                        {link('inline-flex lg:hidden')}
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1} ground>
            <p className="mx-auto mt-10 max-w-[64ch] text-center font-sans text-caption text-ink-2">
              Modelled on a mid-sized lender running the full lifecycle on KrimOS; each figure
              comes from the whole deployment rather than the single surface beside it. The
              figures scale with your live-account count, and the pilot measures them against your
              own baseline before any saving is claimed.
            </p>
          </Reveal>

          <Reveal ground delay={0.06}>
            <div className="mx-auto mt-24 max-w-[760px] text-center">
              <Eyebrow>Already on somebody&rsquo;s budget</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                You are already doing all of this, by hand.
              </h2>
              <p className="mx-auto mt-6 max-w-[52ch] font-sans text-body-lg text-ink-2">
                Take one, take several, take all of them. Every one of them answers to the same
                policy, and everything they do lands in{' '}
                <span className="text-mint">the same record</span>.
              </p>
            </div>
          </Reveal>

          {/* The group headings name who touches each set, never our own
              vocabulary, and every card carries the desk whose budget it comes
              out of. The buyer should feel their operation being mapped. */}
          <div className="mt-14 flex flex-col gap-12">
            {(Object.keys(FAMILIES) as SurfaceFamily[]).map((fam, fi) => {
              const f = FAMILIES[fam]
              const items = SURFACES.filter((x) => x.family === fam)
              return (
                <Reveal key={fam} delay={0.05 * fi}>
                  <div style={{ ['--rgb' as string]: f.rgb } as React.CSSProperties}>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span
                        aria-hidden
                        className="block h-[3px] w-10 shrink-0 self-center rounded-full"
                        style={{ background: 'rgba(var(--rgb),0.85)' }}
                      />
                      <h3 className="font-serif text-display-2 text-ink">{f.label}</h3>
                      <p className="font-sans text-body text-ink-3">{f.note}</p>
                    </div>
                    <ul className="mt-6 grid auto-rows-fr gap-4 md:grid-cols-3">
                      {items.map((x) => (
                        <li key={x.key}>
                          <div className="glass lume flex h-full flex-col p-6">
                            <p className="font-serif text-display-4 text-ink">{x.name}</p>
                            <p className="mt-3 flex-1 font-sans text-body text-ink-2">{x.what}</p>
                            <p className="mt-5 font-mono text-label-micro uppercase text-ink-3">
                              <span style={{ color: 'rgba(var(--rgb),0.95)' }}>Budget</span>{' '}
                              {x.owner}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Section>

        {/* ════════════════════ 2c · One rule, many surfaces ════════════════════
                The signature moment. Breadth only stops competing with point
                solutions when the reader sees the single control plane do one
                thing: a rule changed once binds every surface at once. */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow tone="mint">One place to set policy</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Change the rule once. The whole operation follows.
              </h2>
              <p className="mx-auto mt-6 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Change a settlement limit once. It binds the contact centre, the field app and the
                collections strategy together, and{' '}
                <span className="text-ink">every action after it stamps the version it ran under</span>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mx-auto mt-12 max-w-[820px]">
              <div className="glass rounded-xl p-7 md:p-9">
                <p className="font-mono text-label-micro uppercase text-mint">One limit, everywhere it lands</p>
                <p className="mt-3 font-serif text-display-3 text-ink">
                  Settlement authority, capped at a figure you set.
                </p>
                <div className="fig-grid mt-8 grid gap-px md:grid-cols-3">
                  {[
                    ['The contact centre', 'stops offering more than the cap, on every channel'],
                    ['The field app', 'will not let an officer sign one at the door'],
                    ['Collections strategy', 'stops building treatment ladders that assume it'],
                  ].map(([k, v]) => (
                    <div key={k} className="fig-cell p-5">
                      <p className="font-sans text-[15px] font-medium text-ink">{k}</p>
                      <p className="mt-2 font-sans text-body text-ink-2">{v}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-7 font-sans text-body text-ink-3">
                  That is one change ticket, raised once, in one place.
                </p>
              </div>
            </div>
          </Reveal>
        </Section>

        {/* ════════════════════ 2d · The ladder ════════════════════
                Twelve surfaces reads as an eighteen-month programme until the
                reader sees that it starts with one workflow. */}
        <Section hairline pad="tight">
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>The first ninety days</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                You do not switch it all on at once.
              </h2>
              <p className="mx-auto mt-6 max-w-[52ch] font-sans text-body-lg text-ink-2">
                Which workflow depends on the cost line you have already been told to fix.{' '}
                <Link href="/services" className="text-mint underline-offset-4 hover:underline">
                  How an engagement runs
                </Link>
                .
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="mx-auto mt-12 grid max-w-[1000px] auto-rows-fr gap-4 md:grid-cols-4">
              {[
                ['One workflow', '90 days', 'live on your book'],
                ['The cluster around it', '6 to 9 months', 'three to five workloads'],
                ['The cost line moves', '12 to 18 months', 'around eight workloads'],
                ['All of it', 'ongoing', 'the operation runs on it'],
              ].map(([a, b, c], i) => (
                <li key={a}>
                  <div className="glass flex h-full flex-col p-6">
                    <span className="font-mono text-label-micro uppercase text-mint">{b}</span>
                    <p className="mt-3 font-serif text-display-4 text-ink">{a}</p>
                    <p className="mt-2 font-sans text-body text-ink-2">{c}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Section>

        {/* ════════════════════ 3 · Close ════════════════════ */}
        <Section hairline>
          <Reveal>
            <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                Watch KrimOS run a loan, start to finish.
              </h2>
              <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
                A customer onboarded, a question answered in the app, a call placed only once{' '}
                <span className="text-mint">every check has cleared</span>, and your own team
                working the queue behind it.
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
