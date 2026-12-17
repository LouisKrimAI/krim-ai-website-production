/**
 * /company — who Krim is: the thesis, the name, the markets.
 * STANDALONE pattern (like app/page.tsx + app/krimos/page.tsx):
 * SiteHeader + <main className="relative z-10"> + SiteFooter,
 * metadata + BreadcrumbList JSON-LD. NOT LayerShell.
 * Content-first, calm, premium. Includes a team section (founder + founding team;
 * advisors to follow) — real, named people; keep provenance accurate.
 * No hero image, no devices. Facts: docs/krim-content.md (Global · Contact).
 */

import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'
import Recognition from '@/components/home/Recognition'

export const metadata: Metadata = {
  title: 'Company',
  description:
    'Krim builds KrimOS, the operating system for lending. Every AI action validated before it executes, inside your perimeter, on a single auditable record.',
  alternates: { canonical: 'https://www.krim.ai/company' },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Company — Krim',
    description:
      'Krim builds KrimOS, the operating system for lending. Every AI action validated before it executes, inside your perimeter, on a single auditable record.',
    url: 'https://www.krim.ai/company',
  },
}

const DEMO_HREF = '/contact'

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.krim.ai' },
    { '@type': 'ListItem', position: 2, name: 'Company', item: 'https://www.krim.ai/company' },
  ],
}

// Founders. Keep each bio at or under Vishwa's length (174 chars) -- the two
// cards sit side by side and an uneven pair reads as a ranking.
const FOUNDERS = [
  {
    name: 'Vishwa Nath Jha',
    role: 'Founder & CEO',
    bio: '16 years as an AI researcher, educator and entrepreneur. Previously founder of Saarthi.ai (2017–2025), India’s largest voice AI platform for banks and financial institutions.',
    linkedin: 'https://www.linkedin.com/in/vishwanathjha1/',
  },
  {
    // Owner-supplied background, 2026-12-17. 19 years is the figure from his
    // two most recent bios; an older one said 17 -- use 19. "MSME" is left as
    // the sector, NOT narrowed to "MSME lending", which he did not claim.
    name: 'Louis Parkinson',
    role: 'Co-Founder & COO',
    bio: '19 years of leadership across international NGOs, MSME, deep tech and fintech, in the UK, US, Europe, Africa, India and Australia. Previously CRO of Saarthi.ai.',
    linkedin: 'https://www.linkedin.com/in/louis-oliphant-parkinson/',
  },
]

// Founding engineering team — name · prior / where they trained.
const TEAM = [
  { name: 'Om Mishra', note: 'Sr. FDE · GNIOT', linkedin: 'https://www.linkedin.com/in/om-mishra-063101270/' },
  { name: 'Nachiketa Jha', note: 'Sr. FDE · Heidelberg', linkedin: 'https://www.linkedin.com/in/nachiketa-jha-416701220/' },
  { name: 'Nakshatra Kanchan', note: 'FDE · IIT Patna', linkedin: 'https://www.linkedin.com/in/nakshatra-kanchan/' },
  { name: 'Mohit Singh', note: 'FDE · IIT Patna', linkedin: 'https://www.linkedin.com/in/mohit-singh-bb5430253/' },
  { name: 'Devansh Jindal', note: 'FDE · IIT Patna', linkedin: 'https://www.linkedin.com/in/devansh-jindal-409a75300/' },
  // Note is 'FDE' alone: every other entry carries '· <where they trained>',
  // and that is not on record here. Add it when the owner supplies it.
  { name: 'Pawan Kumar', note: 'FDE', linkedin: 'https://www.linkedin.com/in/pawan123/' },
]

// Advisory board — senior banking & tech leaders (name · reference).
const ADVISORS = [
  { name: 'Deepak Maheshwari', note: 'fmr CFO, SBI Cards', linkedin: 'https://www.linkedin.com/in/deepak-maheshwari-0605b86/' },
  { name: 'R. Shyam Shyamsunder', note: 'fmr MD Investments, Temasek', linkedin: 'https://www.linkedin.com/in/shyam-shyamsunder/' },
  { name: 'Sanjay Thakur', note: 'EVP, Kotak Mahindra Bank', linkedin: 'https://www.linkedin.com/in/sanjay-thakur-a83ab111/' },
  { name: 'Rudra Mishra', note: 'fmr DGM, ICICI Bank', linkedin: 'https://www.linkedin.com/in/rudramishra/' },
  { name: 'Srinivas Gopal', note: 'fmr Spotify advisor', linkedin: 'https://www.linkedin.com/in/srinivas-gopal-710a242/' },
]

// Offices — the letterhead close. Order follows the company's own collateral
// (Patna · Bengaluru · New York). Patna is the STPI incubation address, which
// is also where the CIN is registered (U62010**BR**...).
const OFFICES = [
  {
    city: 'Patna',
    lines: 'Incubation 04, 2nd Floor, New Incubation Building (STPI), Patliputra Colony, Rajeev Nagar Road, Patna, Bihar 800013, India',
  },
  {
    city: 'Bengaluru',
    lines: 'Aspire Coworks, No. 472/7, Balaji Arcade, 2nd & 3rd Floor, 20th L Cross Road, AVS Layout, Ejipura, Koramangala 4th Block, Bengaluru, Karnataka 560095, India',
  },
  {
    city: 'New York',
    lines: '169 Madison Ave STE 15775, New York, NY 10016, United States',
  },
]

// Minimalist LinkedIn link — a small circular icon button (no headshots, no initials).
function LinkedInLink({ href, name }: { href: string; name: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn`}
      /* -m-1.5 keeps the 44px target from pushing the cards apart: the box grows
         to the tap floor, the margin pulls the extra back out of flow, and the
         32px ring below is still what you see. */
      className="group/li -m-1.5 inline-flex h-11 w-11 items-center justify-center"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft text-ink-3 transition-colors group-hover/li:border-mint/40 group-hover/li:bg-mint/[0.04] group-hover/li:text-mint">
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.25 8h4.5v15H.25V8zM8.5 8h4.31v2.05h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V23h-4.5v-6.49c0-1.55-.03-3.54-2.16-3.54-2.16 0-2.49 1.69-2.49 3.43V23H8.5V8z" />
      </svg>
      </span>
    </a>
  )
}

export default function CompanyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <SiteHeader />
      <main className="relative z-10">
        {/* ---- 1 · Hero ---- */}
        <Section className="!pt-24 !pb-24 min-h-[85vh] flex items-center [&>div]:w-full">
          <div className="mx-auto max-w-[860px] text-center">
            <Reveal ground>
              <Eyebrow>Company</Eyebrow>
              {/* the Krim anchor line, set as the three-line monument (the
                  homepage's proven hero architecture): the carved word over
                  the dark hollow, white lines above and below.

                  A DELIBERATE DIVERGENCE was decided 2026-12-01, when the
                  homepage hero read "...for Safe Autonomy in Lending" to sell
                  the product while this page kept the pure brand line — three
                  lines here, four there.

                  That divergence no longer exists. The homepage was reverted to
                  the same three lines on 2026-12-07 at the owner's request (see
                  components/home-v2/HomeBodyV2.tsx and components/home/HomeHero.tsx),
                  so / and /company now carry an IDENTICAL h1. Still not drift —
                  both states were chosen — but if the two should read differently
                  again, change THIS page: the homepage hero copy is owner-locked. */}
              {/* display-hero with a lower floor: at 320px the token's 3rem
                  minimum clips "Superintelligence"; 2.5rem fits, and above
                  ~727px the clamp resolves identically to the token */}
              <h1 className="mt-5 font-serif text-[clamp(2.5rem,6.6vw,5.75rem)] leading-[1.04] tracking-[-0.02em] text-ink">
                <span className="block">Sovereign</span>
                <span className="block text-grad-carved">Superintelligence</span>
                <span className="block">for Safe Autonomy</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12} ground>
              <p className="mx-auto mt-7 max-w-[56ch] font-sans text-body-lg text-ink-2">
                We make AI <span className="text-mint">provable</span> enough to run a bank.
                Krim&rsquo;s first product is <span className="text-ink">KrimOS</span>, the
                agent operating system for lending.
              </p>
            </Reveal>
          </div>
        </Section>

        {/* ---- 2 · The thesis — the spine, one literary passage ---- */}
        <Section hairline>
          <div className="mx-auto max-w-[820px]">
            <Reveal ground>
              <Eyebrow>The thesis</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <GlassCard accent className="mt-6 p-9 md:p-14">
                <p className="font-serif text-[clamp(1.5rem,3vw,2.15rem)] leading-[1.32] text-ink">
                  The institutions that move the world&rsquo;s money could never run on AI they
                  couldn&rsquo;t prove, or risk what left their walls. So the
                  most consequential work stayed manual: too important to automate, too costly to
                  leave alone.
                </p>
                <p className="mt-7 font-serif text-[clamp(1.5rem,3vw,2.15rem)] leading-[1.32] text-ink-2">
                  Krim made <span className="text-mint">proof the runtime</span>, every action
                  validated before it can execute, and kept the whole system{' '}
                  <span className="text-ink">inside the perimeter</span>, where the data already
                  lives. With those two settled, the machines can finally act. And because they act
                  on a single record, the system learns the operation and{' '}
                  <span className="text-mint">compounds</span> with every action it takes.
                </p>
                <p className="mt-9 font-mono text-label-micro uppercase tracking-[0.18em] text-mint">
                  Validated before it acts · Smarter after it acts · Never leaves your walls
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- 3 · The name ---- */}
        <Section hairline>
          <div className="grid items-center gap-12 md:grid-cols-[1fr_1fr]">
            <Reveal ground>
              <div>
                <Eyebrow>The name</Eyebrow>
                <h2 className="mt-4 max-w-[20ch] font-serif text-display-1 text-ink">
                  Judgment, made checkable.
                </h2>
                <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  Our validator is <span className="text-ink">Krim-Nyāya</span>. It draws on{' '}
                  <span className="text-ink">Navya-Nyāya</span>, the formal logic of Mithila,
                  sharpened in the fourteenth century out of two thousand years of Nyāya reasoning
                  about what follows from what.
                </p>
                <p className="mt-5 max-w-[52ch] font-sans text-body-lg text-ink-2">
                  It gives us a precise grammar for turning a regulation into a check a machine can
                  run, and a decision into something an auditor can read.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <GlassCard className="p-9 md:p-11">
                <p className="font-serif text-[clamp(1.3rem,2.4vw,1.75rem)] leading-snug text-ink">
                  A formal logic built to say exactly when a conclusion holds, put to work as the
                  runtime that decides whether an action is allowed to happen at all.
                </p>
                <p className="mt-7 font-mono text-label-micro uppercase tracking-[0.18em] text-ink-3">
                  Navya-Nyāya · Mithila → Krim-Nyāya
                </p>
              </GlassCard>
            </Reveal>
          </div>
        </Section>

        {/* ---- 3.5 · Team — founder (bio) + Saarthi track record + founding engineering team
               + advisory board. Real, named people; affiliations as provided. ---- */}
        <Section hairline>
          <div className="mx-auto max-w-[940px]">
            <Reveal ground>
              <div className="text-center">
                <Eyebrow>Team</Eyebrow>
                <h2 className="mt-4 font-serif text-display-1 text-ink">
                  A founder who has already put AI inside India&rsquo;s banks.
                </h2>
                <p className="mx-auto mt-6 max-w-[54ch] font-sans text-body-lg text-ink-2">
                  Vishwa Nath Jha built Saarthi.ai into India&rsquo;s largest voice AI platform for
                  banks and lenders. He and Louis Parkinson are building KrimOS with the engineers
                  and bankers below.
                </p>
              </div>
            </Reveal>

            {/* Founder */}
            <Reveal delay={0.08}>
              {/* Grid items stretch by default, so both cards match height
                  without a min-h floor; mt-auto pins the two LinkedIn links to
                  a common baseline when the bios differ in length. */}
              <div className="mx-auto mt-12 grid max-w-[920px] gap-6 md:grid-cols-2">
                {FOUNDERS.map((f) => (
                  <div key={f.name} className="glass lume flex h-full flex-col p-8 text-center md:p-9">
                    <h3 className="font-serif text-display-4 leading-none text-ink">{f.name}</h3>
                    <p className="mt-2.5 font-mono text-label-micro uppercase tracking-[0.18em] text-mint">
                      {f.role}
                    </p>
                    <p className="mx-auto mt-4 max-w-[52ch] font-sans text-body text-ink-2">{f.bio}</p>
                    <div className="mt-auto flex justify-center pt-5">
                      <LinkedInLink href={f.linkedin} name={f.name} />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Founding engineering team */}
            <Reveal delay={0.16} ground>
              <p className="mt-12 text-center font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">
                Founding engineering team
              </p>
            </Reveal>
            {/* justify-START, not center: five advisors wrap 3 + 2, and centring
                floats the orphan pair into the middle so columns 1 and 3 break
                against the 6-card team grid directly above, which wraps 3 + 3.
                Two adjacent clusters of identical cards must obey one rule. */}
            <div className="mt-5 flex flex-wrap justify-start gap-4">
              {TEAM.map((m, i) => (
                <Reveal key={m.name} delay={0.03 * i} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]">
                  <div className="glass flex h-full flex-col items-center gap-2 p-5 text-center">
                    <p className="font-serif text-display-4 text-ink">{m.name}</p>
                    <p className="font-sans text-[14px] text-ink-2">{m.note}</p>
                    <LinkedInLink href={m.linkedin} name={m.name} />
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Advisory board */}
            <Reveal delay={0.2} ground>
              <p className="mt-12 text-center font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">
                Advisory board
              </p>
            </Reveal>
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              {ADVISORS.map((a, i) => (
                <Reveal key={a.name} delay={0.03 * i} className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]">
                  <div className="glass flex h-full flex-col items-center gap-2 p-5 text-center">
                    <p className="font-serif text-display-4 text-ink">{a.name}</p>
                    <p className="font-sans text-[14px] text-ink-2">{a.note}</p>
                    <div>
                      <LinkedInLink href={a.linkedin} name={a.name} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>

        {/* ---- 4 · Recognition — official marks, true-colour, precise language ---- */}
        <Section>
          <Reveal>
            <Recognition />
          </Reveal>
        </Section>

        {/* ---- 5 · Markets & contact — kept high-level; the per-jurisdiction
               detail lives on /trust, so this stays general and doesn't over-commit ---- */}
        <Section hairline>
          <Reveal ground>
            <div className="mx-auto max-w-[760px] text-center">
              <Eyebrow>The law, by jurisdiction</Eyebrow>
              <h2 className="mt-4 font-serif text-display-1 text-ink">
                Different jurisdictions, one runtime.
              </h2>
              <p className="mx-auto mt-6 max-w-[54ch] font-sans text-body-lg text-ink-2">
                Five jurisdictions are encoded in the runtime: the United States, the United
                Kingdom, India, Nigeria and Brazil. The{' '}
                <span className="text-ink">same system enforces all five</span>, and only the
                rulebook it reads changes.
              </p>
              <Reveal delay={0.1} ground>
                <p className="mt-6 font-sans text-body text-ink-2">
                  <Link
                    href="/trust"
                    className="text-mint underline-offset-4 transition-colors hover:underline"
                  >
                    See how the rules are encoded &rarr;
                  </Link>
                </p>
              </Reveal>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard className="mx-auto mt-14 max-w-[720px] p-10 text-center md:p-14">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                See the proof for yourself.
              </h2>
              <p className="mx-auto mt-5 max-w-[48ch] font-sans text-body text-ink-2">
                Talk to us about a pilot, or write to{' '}
                <a
                  href="mailto:sales@krim.ai"
                  className="text-mint underline-offset-4 transition-colors hover:underline"
                >
                  sales@krim.ai
                </a>
                .
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
                <CTA href="/krimos" variant="secondary">
                  Explore KrimOS
                </CTA>
              </div>
            </GlassCard>
          </Reveal>

          {/* legal footprint — deliberately quiet fine print: the registered
              entity and office, closing the page like a letterhead's last line */}
          <Reveal delay={0.14}>
            <div className="mt-14 border-t border-soft pt-9">
              <p className="text-center font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">
                Krim SSI Labs · CIN U62010BR2025PTC080620
              </p>
              <p className="mt-2 text-center font-mono text-[11px] tracking-[0.08em] text-ink-3">
                House No. 179, 1st Floor, Lane 2 Ramcharit, Patahi, Bandra, Muzaffarpur, Bihar 843113, India
              </p>
              {/* three offices, one row: top-aligned columns so every city
                  label sits on the same baseline regardless of address length */}
              <address className="mx-auto mt-7 grid max-w-[980px] items-start gap-8 not-italic sm:grid-cols-3">
                {OFFICES.map((o) => (
                  <div key={o.city} className="text-center">
                    <p className="font-mono text-label-micro uppercase tracking-[0.22em] text-mint/85">
                      {o.city}
                    </p>
                    <p className="mx-auto mt-2.5 max-w-[34ch] font-sans text-caption leading-relaxed text-ink-2">
                      {o.lines}
                    </p>
                  </div>
                ))}
              </address>
            </div>
          </Reveal>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
