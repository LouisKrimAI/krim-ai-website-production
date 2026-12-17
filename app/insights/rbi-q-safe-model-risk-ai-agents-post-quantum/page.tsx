/**
 * /insights/rbi-q-safe-model-risk-ai-agents-post-quantum — Regulatory notes 02.
 *
 * Copy is the owner-approved V3 editorial draft
 * (krim-inbox/Krim-regulatory-notes-v3/post-quantum.html). V3 SUPERSEDES the
 * earlier Q-SAFE handoff this page was first built from, and the rewrite is
 * substantive, not cosmetic: the capability table, its "[CONFIRM]" row, the
 * 33/84/83/39/16 survey tiles, the ten-row dated checklist and the five
 * questions to RBI are all gone, replaced by "These are research directions,
 * not claims of deployed post-quantum capabilities." Do not reinstate any of
 * them from the old draft.
 *
 * REVISED 2026-12-17 from the owner's updated draft. The substantive changes:
 * the "proposed milestones" sentence no longer says "None of them binds a
 * lender today" (it now reads "not in themselves binding RBI deadlines"); the
 * hash-chain / batch-signing sentence is hedged to what the mechanisms can
 * support; the provider question names hybrid post-quantum key exchange and
 * scopes Google's change to the Chrome Root Store, distinct from private PKIs;
 * and a dated NITI Aayog update note was added. Two sources were appended (NITI
 * Aayog QRAF, the Q-SAFE Committee Report itself), so refs [1]-[6] keep their
 * numbers. The DST source URL was replaced because the old dst.gov.in path 404s.
 * All eight source URLs were checked, 2026-12-17.
 *
 * The slug is unchanged from the first build. Nothing was ever published under
 * it, and it carries better search terms than the V3 filename (post-quantum).
 *
 * PUBLISHED 2026-12-15. It was held behind `draft: true` while the V3 copy was
 * reviewed; that flag is gone, so the article is on the /insights grid, in the
 * sitemap, indexable, and hand-added to public/llms.txt (a static file the flag
 * never reached). To pull it again, restore `draft: true` in _posts.ts AND
 * remove its llms.txt line — both steps, not one.
 *
 * Byline: none. The V3 draft credits "Krim Research"; the owner ruled on
 * 2026-12-12 to keep the site convention, where ArticleShell credits the Krim
 * organisation on every article.
 *
 * The hero carries its own dimensions and blur inline rather than going through
 * lib/image-manifest.ts, because scripts/optimize_images.py and the generated
 * manifest are both mid-edit in another working session and the pipeline
 * rewrites that manifest wholesale. Fold it in later.
 */

import Image from 'next/image'
import Reveal from '@/components/Reveal'
import { GlassCard } from '@/components/ui'
import ArticleShell, { articleMetadata, postBySlug } from '@/components/ArticleShell'
import { Ref, NoteAside, NoteFigure, NoteH2, NotePanel, SourceList } from '@/components/insights/RegulatoryNote'

const POST = postBySlug('rbi-q-safe-model-risk-ai-agents-post-quantum')

const HERO = {
  src: '/images/insights/qsafe-hero.webp',
  w: 1600,
  h: 900,
  blur: 'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAQBACdASoYAA4APulkq04pJaQiMAgBIB0JZwAAW+voWdSKWJyDrOM7cAD+8qrAYzawHSns+D9U4roE3kyQUZdSDiWXkT49F0QqZLJz+SvCclM/GtnSwX8HZYYAylyAxZnOpgNZL2InDNvVvSztgAAA',
  alt: 'Clear archival blocks connected by a green filament',
}

export const metadata = articleMetadata(POST)

const LD_EXTRAS = {
  about: {
    '@type': 'Thing',
    name: 'RBI Q-SAFE committee report on post-quantum cryptography in the financial sector',
    url: 'https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64154',
  },
  keywords:
    'RBI Q-SAFE report, post-quantum cryptography NBFC, RBI Model Risk Management Guidance 2026, agentic AI audit trail, cryptographic inventory, SETU framework, evidence record renewal',
}

const PROBLEMS = [
  {
    n: '01',
    kind: 'Confidentiality',
    title: 'Harvest now, decrypt later.',
    body: 'Encrypted information captured today may become readable if the vulnerable key exchange protecting it is broken later.',
    kicker: 'Protect the information.',
  },
  {
    n: '02',
    kind: 'Authenticity',
    title: 'Trust now, forge later.',
    body: 'Historical digital signatures may become vulnerable if the algorithms used to create them are broken.',
    kicker: 'Protect the evidence.',
  },
]

const STRATA = {
  src: '/images/insights/qsafe-strata.webp',
  alt: 'A deep stack of handmade paper sheets seen edge-on, with a single green filament running vertically through every layer and one gold leaf mark on the top sheet.',
  w: 1520,
  h: 855,
  blur: 'data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAACwAwCdASoUAAsAPu1mqk2ppaQiMAgBMB2JZQC7ACFrycCpkLpROAD+8qZM7H19NdNrCtpl0M/PuoCxxZCGhYEvOvrlgAAA',
}

const LIFECYCLE = [
  { when: '2026', step: 'Create', body: 'Capture and protect the record.' },
  {
    when: 'Before deprecation',
    step: 'Renew',
    body: 'Preserve evidence using trusted timestamps and current mechanisms.',
  },
  { when: '2035', step: 'Verify', body: 'Evaluate the record and its evidence history.' },
]

const DIRECTION = [
  // Deliberately NOT `near: true`. That flag renders the date gold (the
  // "imminent/boundary" tone) and there is no expiry logic, so after 22 Dec 2026
  // the page would keep flagging urgency about a closed window. Stated as a
  // dated fact instead, which stays true in both tenses.
  { when: '22 Dec 2026', what: 'Close of the public feedback window on the Q-SAFE report.' },
  { when: '2027', what: 'Establish ownership, inventories and migration priorities.' },
  {
    when: '2028–29',
    what: 'Proposed migration and adoption on the critical-infrastructure track.',
  },
  { when: '2033', what: 'Longer enterprise adoption horizon referenced in the national roadmap.' },
]

const SOURCES = [
  {
    label: 'RBI — Q-SAFE report announcement (9 December 2026)',
    href: 'https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64154',
  },
  {
    label: 'RBI — Model Risk Management Guidance (3 December 2026)',
    href: 'https://rbi.org.in/scripts/bs_viewcontent.aspx?Id=5240',
  },
  {
    label: 'DST — Quantum-Safe Ecosystem in India roadmap',
    // The dst.gov.in path this pointed at returns 404. Verified 2026-12-17:
    // this is where the roadmap PDF is actually served.
    href: 'https://master-dst.digifootprint.gov.in/static/uploads/2026/07/dba5f97fa8f4c8db5ef668306548a470.pdf',
  },
  { label: 'NIST — IR 8547', href: 'https://csrc.nist.gov/pubs/ir/8547/final' },
  {
    label: 'IETF — Evidence Record Syntax (RFC 4998)',
    href: 'https://www.rfc-editor.org/rfc/rfc4998',
  },
  {
    label: 'Google — Keeping HTTPS connections safe in Chrome',
    href: 'https://blog.google/security/keeping-https-connections-safe-in-chrome/',
  },
  {
    label: 'NITI Aayog — Quantum Risk Assessment Framework (December 2026), p. 30',
    href: 'https://www.niti.gov.in/sites/default/files/2026-12/Quantum-Risk-Assessment-Framework.pdf#page=30',
  },
  {
    label: 'RBI — Q-SAFE Committee Report, 9 December 2026',
    href: 'https://www.rbi.org.in/scripts/PublicationReportDetails.aspx?ID=1330&UrlPage=',
  },
]

/** The page's signature: the two risks set side by side, because the article's
 *  whole argument is that they are different problems on different clocks. */
function TwoProblems() {
  return (
    <NotePanel
      caption="Two different risks, on two different clocks. The mitigations and the timelines need not match."
    >
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-0">
        {PROBLEMS.map((p, i) => (
          <div
            key={p.n}
            className={`flex flex-col ${i === 1 ? 'sm:border-l sm:border-soft sm:pl-8' : 'sm:pr-8'}`}
          >
            <p className="font-mono text-label-micro uppercase text-gold">
              {p.n} / {p.kind}
            </p>
            <p className="mt-3 font-serif text-display-4 text-ink">{p.title}</p>
            <p className="mt-3 font-sans text-caption leading-relaxed text-ink-2">{p.body}</p>
            <p className="mt-auto pt-4 font-sans text-caption text-ink">{p.kicker}</p>
          </div>
        ))}
      </div>
    </NotePanel>
  )
}

export default function Page() {
  return (
    <ArticleShell
      post={POST}
      headline={<>Will your AI audit trail survive 2035?</>}
      eyebrowTone="gold"
      ldExtras={LD_EXTRAS}
      image={
        <figure className="mx-auto mb-12 mt-4 w-full max-w-[900px] px-6 md:mb-16 md:px-10">
          <div className="relative overflow-hidden rounded-lg border border-soft">
            <Image
              src={HERO.src}
              alt={HERO.alt}
              width={HERO.w}
              height={HERO.h}
              placeholder="blur"
              blurDataURL={HERO.blur}
              priority
              sizes="(max-width: 868px) 100vw, 820px"
              className="h-auto w-full"
            />
          </div>
        </figure>
      }
      related={['who-gave-the-ai-permission', 'anatomy-of-a-validated-action']}
      cta={{
        heading: 'Discuss long-lived audit evidence.',
        body: 'If you are scoping evidence retention for records that have to outlive the system that wrote them, we would like to compare notes.',
        href: '/contact',
        label: 'Contact Krim',
      }}
    >
      <Reveal>
        <p className="font-sans text-body-lg text-ink-2">
          A lending decision made today may be examined years after the system that made it has been
          replaced. <span className="text-ink">The record needs to survive.</span> So does the
          ability to establish whether it can be trusted.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          That question sharpens as AI agents start taking actions inside lending operations.
          RBI&rsquo;s Model Risk Management Guidance and Q-SAFE committee report address different
          aspects of financial infrastructure. Read together, they raise a question about the
          durability of AI accountability.
          <Ref n={1} /> <Ref n={2} />
        </p>
      </Reveal>

      <Reveal>
        <GlassCard accent className="my-10 p-6 sm:p-8 md:p-10">
          <p className="font-serif text-article leading-snug text-ink">
            Post-quantum readiness is not only about keeping information secret. It is also about
            maintaining the authenticity of evidence over time.
          </p>
        </GlassCard>
      </Reveal>

      <Reveal>
        <NoteAside title="2035 is a planning horizon">
          It is not a forecast of when quantum computers will break current encryption, nor a
          universal Indian regulatory deadline.
          <Ref n={4} />
        </NoteAside>
      </Reveal>

      <Reveal>
        <NoteH2 id="problems">Secrets are only half the exposure</NoteH2>
      </Reveal>

      <Reveal>
        <TwoProblems />
      </Reveal>

      <Reveal>
        <p className="font-sans text-body text-ink-2">
          Loan records, KYC information, interaction recordings and audit evidence may remain
          sensitive or operationally important for years. Migration priorities should therefore
          reflect <span className="text-ink">the protection lifetime of the information</span>, its
          exposure and the time needed to replace vulnerable cryptography.
        </p>

        <NoteFigure
          src={STRATA.src}
          alt={STRATA.alt}
          width={STRATA.w}
          height={STRATA.h}
          blur={STRATA.blur}
          caption="Records pile up for years. What has to stay unbroken is the evidence running through them, for as long as they matter."
        />

        <NoteH2 id="disputed">A disputed decision, years later</NoteH2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Consider an illustrative case: in 2035, a lender investigates a repayment arrangement
          recorded by an AI agent in 2026. The original software and model have since changed. What
          would help establish the integrity of the old record?
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          The lender might need the action, policy version, approval record and supporting
          references, alongside evidence that the record existed at the relevant time and has not
          been improperly altered. A digital signature can authenticate use of a key; it does not,
          by itself, establish <span className="text-ink">the identity or authority of the actor</span>.
        </p>
      </Reveal>

      <Reveal>
        <NotePanel
          label="Illustrative evidence lifecycle"
          caption="Illustrative sequence only. Renewal must take place while the earlier mechanisms remain trustworthy; it cannot retrospectively repair compromised evidence."
        >
          <ol className="grid gap-3 sm:grid-cols-3">
            {LIFECYCLE.map((l) => (
              <li key={l.step} className="border-t border-soft pt-4 sm:pt-5">
                {/* "Before deprecation" wraps to two lines while the two years
                    do not, which pushed "Renew" out of line with its siblings.
                    Floor the label where the three sit side by side. */}
                <p className="font-mono text-label-micro uppercase leading-tight text-cyan sm:min-h-[1.75rem]">
                  {l.when}
                </p>
                <p className="mt-2 font-serif text-display-4 text-ink">{l.step}</p>
                <p className="mt-2 font-sans text-caption leading-relaxed text-ink-2">{l.body}</p>
              </li>
            ))}
          </ol>
        </NotePanel>
      </Reveal>

      <Reveal>
        <p className="font-sans text-body text-ink-2">
          These are different jobs done by different mechanisms. Hashing, encryption, signatures
          and trusted timestamps each answer a different question. Hash chains with independently
          anchored roots can support integrity.{' '}
          <span className="text-ink">Timely renewal of evidence records</span> can help preserve
          long-term verifiability. Batch signing may reduce overhead, provided inclusion proofs,
          ordering and trusted timestamping remain dependable.
          <Ref n={5} />
        </p>

        <NoteH2 id="direction">The regulatory direction</NoteH2>
        <p className="mt-5 font-sans text-body text-ink-2">
          RBI released its Q-SAFE committee report for public feedback on 9 December 2026.
          <Ref n={8} /> Its SETU framework proposes a phased transition, from governance and
          cryptographic discovery through testing and migration. These are{' '}
          <span className="text-ink">proposed milestones</span>, informed by the national roadmap,
          and are not in themselves binding RBI deadlines.
        </p>
        <dl className="mt-8 border-t border-soft">
          {DIRECTION.map((d) => (
            <div
              key={d.when}
              className="grid gap-x-8 gap-y-1 border-b border-soft py-5 md:grid-cols-[minmax(0,10rem)_1fr] md:items-baseline"
            >
              <dt className="font-mono text-label-micro uppercase text-cyan">{d.when}</dt>
              <dd className="font-sans text-body text-ink-2">{d.what}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-sans text-body text-ink-2">
          How the faster track applies to individual NBFCs and systems still needs clarification.
          NIST&rsquo;s milestones are useful context where international suppliers are involved.
          <Ref n={3} /> <Ref n={4} />
        </p>

        <NoteAside title="Update, 17 December 2026">
          NITI Aayog&rsquo;s Quantum Risk Assessment Framework reinforces this distinction: 2029 is
          a financial-sector planning assumption, not a compliance deadline.
          <Ref n={7} />
        </NoteAside>

        <NoteH2 id="start">Start with the evidence that must last</NoteH2>
        <p className="mt-5 font-sans text-body text-ink-2">
          A practical programme begins with an accountable executive and a{' '}
          <span className="text-ink">cryptographic inventory</span>, including algorithms, keys,
          certificates, cloud services and third-party dependencies. Prioritise both
          confidentiality and verifiability, then test migration paths in non-production.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Ask providers how they will migrate to{' '}
          <span className="text-ink">hybrid post-quantum key exchange</span> and update signature
          and key-management mechanisms, and where classical dependencies remain. Google&rsquo;s
          planned Chrome certificate changes concern chains leading to roots in the Chrome Root
          Store; they should be considered separately from private PKIs, API clients and other TLS
          environments.
          <Ref n={6} />
        </p>

        <NoteH2 id="krim">An engineering question for governed AI</NoteH2>
        <p className="mt-5 font-sans text-body text-ink-2">
          Where agent governance meets cryptographic resilience is an open architectural
          question, and one we are working on:{' '}
          <span className="text-ink">cryptographic agility, evidence anchoring</span>, cryptographic
          inventories and policy-driven key management. This is active research, not deployed
          post-quantum capability.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Four things are worth settling as the framework firms up: the scope of the proposed
          tracks, what is expected on evidence retention and verification, how third-party
          dependencies are treated, and whether{' '}
          <span className="text-ink">a common cryptographic inventory format</span> would be worth
          having.
        </p>

      </Reveal>

      <Reveal>
        <SourceList
          items={SOURCES}
          note="This article provides research commentary, not legal or regulatory advice."
        />
      </Reveal>
    </ArticleShell>
  )
}
