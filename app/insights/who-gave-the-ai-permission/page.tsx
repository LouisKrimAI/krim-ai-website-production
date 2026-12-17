/**
 * /insights/who-gave-the-ai-permission — Regulatory notes 01.
 *
 * Copy is the owner-approved V3 editorial draft
 * (krim-inbox/Krim-regulatory-notes-v3/rbi-ai-guidance.html). V3 supersedes the
 * earlier "RBI's AI guidance: what it asks of lenders" brief entirely — it is a
 * different, shorter article built around one fictional collections example.
 * Rendered verbatim; the only omission is the byline (see below).
 *
 * REVISED 2026-12-17 from the owner's updated draft: the RAAI guidance is given
 * its full title, the regulatory-status note now says plainly that the
 * four-question framework is not RBI-prescribed and points at MRM paragraphs
 * 54-59, the RAAI paragraph span 139-142 is restored (see the verification note
 * at its call site), the Intervention question is reworded to the capability
 * rather than the control, and the KrimOS paragraph is stated as design intent.
 * Diagrams, imagery and layout are unchanged.
 *
 * PUBLISHED 2026-12-15. It was held behind `draft: true` while the V3 copy was
 * reviewed; that flag is gone, so the article is on the /insights grid, in the
 * sitemap, indexable, and hand-added to public/llms.txt (a static file the flag
 * never reached). To pull it again, restore `draft: true` in _posts.ts AND
 * remove its llms.txt line — both steps, not one.
 *
 * Byline: none. The V3 draft credits "Vishwa Nath Jha"; the owner ruled on
 * 2026-12-12 to keep the site convention instead, where ArticleShell credits the
 * Krim organisation on every article. Flagged, not silently dropped.
 *
 * Imagery. The V3 HTML shipped no editorial photograph for this piece, only a
 * typographic share card, which left the article the one bare entry on an
 * otherwise image-led /insights grid. The hero is now `square-seal` from the
 * krim-article-handoff set: one record sealed in glass with the mint filament
 * running through the gold seal — authority passing through the record, which is
 * the article's argument in a single frame.
 *
 * The typographic "Intelligence ≠ Authority" statement is still the signature
 * element, but it now sits inside the section that argues it rather than in the
 * hero slot, where it was asserting a thesis the reader had not yet met.
 *
 * Every diagram here is explicitly labelled illustrative. That is a claim-floor
 * requirement from the source draft ("not product screenshots or real borrower
 * data"), not styling — do not drop the captions.
 */

import Image from 'next/image'
import Reveal from '@/components/Reveal'
import ArticleShell, { articleMetadata, postBySlug } from '@/components/ArticleShell'
import { Ref, NoteAside, NoteFigure, NoteH2, NotePanel, SourceList } from '@/components/insights/RegulatoryNote'

const POST = postBySlug('who-gave-the-ai-permission')

export const metadata = articleMetadata(POST)

const LD_EXTRAS = {
  about: {
    '@type': 'Thing',
    // Must track the title used in the body and the source list -- geo-kit.md
    // requires the entity name exactly, and this is the surface a machine reads
    // literally.
    name: 'RBI Guidance on Responsible Adoption of Artificial Intelligence (RAAI Guidance) in the Financial Sector, 2026',
    url: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13782&Mode=0',
  },
  keywords:
    'RBI responsible AI guidance, RAAI, agentic AI lending, AI agent authority, action-level governance, AI audit evidence, model risk management India',
}

const CORRIDOR = {
  src: '/images/insights/qsafe-corridor.webp',
  alt: 'A dark archival corridor of stone panels, a green line stepping down along the wall into the distance, with one brass drawer drawn out and lit.',
  w: 1520,
  h: 855,
  blur: 'data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAABwAwCdASoUAAsAPu1iqU2ppaQiMAgBMB2JaQAAUqppYiYAUAAA/vK0vKjiEfdkO38xmMTRMVNrAtwvgzatGFS/MObS0eVyAAA=',
}

const HERO = {
  src: '/images/insights/permission-hero.webp',
  alt: 'A single sheet of handmade paper sealed inside a block of clear glass, a brass seal at its centre, with one green filament running straight through the seal from edge to edge.',
  w: 1520,
  h: 855,
  blur: 'data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQBACdASoUAAsAPu1iqU2ppaOiMAgBMB2JZQC7AB7A9AHh0J33xPaoAAD+8qa8jw1m3hTdon3QiMD3xjpIaBJXhgg2mzDIILc1aPvpKjh6oq0mShc9VmMUpDdIReAA',
}

const QUESTIONS = [
  { term: 'Scope', def: 'Which actions, systems and customer records can the agent access?' },
  { term: 'Authority', def: 'What permissions, limits and approvals govern each action?' },
  { term: 'Evidence', def: 'Can the institution reconstruct the relevant checks and outcome?' },
  {
    term: 'Intervention',
    def: 'Can the agent be suspended independently of its operation, with an appropriate fallback?',
  },
]

const ACTIONS = [
  {
    lead: 'Inventory AI use cases',
    rest: 'and distinguish recommendations from actions that change financial or customer records.',
  },
  {
    lead: 'Assign accountable owners',
    rest: 'and define permissions, approval thresholds and escalation paths according to risk.',
  },
  {
    lead: 'Test the controls before deployment',
    rest: 'and reassess them after material changes, including supplier changes.',
  },
  {
    lead: 'Evaluate whether evidence and independent intervention',
    rest: 'remain available when systems fail.',
  },
]

const BRANCHES = [
  { state: 'Permitted', action: 'Execute', tone: 'text-mint' },
  { state: 'Review needed', action: 'Escalate', tone: 'text-cyan' },
  { state: 'Prohibited', action: 'Block', tone: 'text-gold' },
]

const RECORD = [
  { k: 'Proposed action', v: 'Extend repayment deadline' },
  { k: 'Policy check', v: 'Human approval required' },
  { k: 'Decision', v: 'Escalated; no loan record changed' },
  { k: 'Evidence', v: 'Policy version, interaction reference, decision and timestamp' },
]

const SOURCES = [
  {
    label:
      'RBI — Guidance on Responsible Adoption of Artificial Intelligence (RAAI Guidance) in the Financial Sector, 2026 (10 December 2026)',
    href: 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13782&Mode=0',
  },
  {
    label: 'RBI — Model Risk Management Guidance (3 December 2026)',
    href: 'https://rbi.org.in/scripts/bs_viewcontent.aspx?Id=5240',
  },
]

/** The page's signature: the thesis set as a statement, not a sentence. */
function Statement() {
  return (
    <Reveal>
      <div className="my-10 border-y border-soft">
        <div
          role="img"
          className="flex flex-col flex-wrap items-center justify-center gap-x-5 gap-y-2 py-12 text-center min-[480px]:flex-row min-[480px]:gap-y-3 md:py-14"
          aria-label="Intelligence is not authority"
        >
          <span className="font-serif text-display-3 leading-none text-ink">Intelligence</span>
          <span aria-hidden className="font-sans text-display-3 leading-none text-mint">
            &ne;
          </span>
          <span className="font-serif text-display-3 leading-none text-ink">Authority</span>
        </div>
      </div>
    </Reveal>
  )
}

/** Proposed action → policy and authority check → one of three outcomes → record. */
function ControlBoundary() {
  return (
    <NotePanel
      label="Illustrative control boundary · collections"
      caption="Conceptual architecture, not a representation of any particular KrimOS configuration."
    >
      <div className="rounded-sm border border-soft p-5 text-center">
        <p className="font-mono text-label-micro uppercase text-cyan">Proposed action</p>
        <p className="mt-2 font-sans text-body text-ink">Change the repayment deadline</p>
      </div>

      <p aria-hidden className="py-3 text-center font-mono text-display-4 leading-none text-ink-3">
        &darr;
      </p>

      <div className="rounded-sm border border-soft bg-[color:var(--fill-weak)] p-5 text-center">
        <p className="font-mono text-label-micro uppercase text-ink-2">Policy + authority check</p>
        <p className="mt-2 font-sans text-body text-ink">Is the change permitted?</p>
      </div>

      <p aria-hidden className="py-3 text-center font-mono text-display-4 leading-none text-ink-3">
        &darr;
      </p>

      <div className="grid gap-3 sm:grid-cols-3">
        {BRANCHES.map((b) => (
          <div key={b.state} className="rounded-sm border border-soft p-4 text-center">
            <p className={`font-mono text-label-micro uppercase ${b.tone}`}>{b.state}</p>
            <p className="mt-2 font-sans text-body text-ink">{b.action}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 rounded-sm border border-soft bg-[color:var(--fill-weak)] p-4 text-center font-sans text-caption text-ink-2">
        Record the applicable checks, decision and outcome
      </p>
    </NotePanel>
  )
}

export default function Page() {
  return (
    <ArticleShell
      post={POST}
      headline={<>Who gave the AI permission?</>}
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
      related={['rbi-q-safe-model-risk-ai-agents-post-quantum', 'the-autonomy-dial']}
      cta={{
        heading: 'Discuss action-level governance.',
        body: 'We welcome conversations with lending, risk and technology teams working on these questions.',
        href: '/contact',
        label: 'Contact Krim',
      }}
    >
      <Reveal>
        <p className="font-sans text-body-lg text-ink-2">
          Imagine a collections agent receives a request from a borrower to extend a repayment
          deadline. The agent can understand the request. It can propose a new date. But should it
          have <span className="text-ink">the authority to change the loan record?</span>
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          That is not primarily a question of model accuracy. It is a question of{' '}
          <span className="text-ink">operational authority</span>. A lender must decide which
          actions an AI system can take, under what conditions, and how to demonstrate that those
          conditions were respected.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          RBI&rsquo;s Guidance on Responsible Adoption of Artificial Intelligence (RAAI Guidance)
          in the Financial Sector, 2026, issued on 10 December 2026, brings this distinction into
          focus. Read alongside the Model Risk Management (MRM) Guidance issued on 3 December, it
          provides a useful direction for institutions deploying AI across lending operations.
          <Ref n={1} /> <Ref n={2} />
        </p>
      </Reveal>

      <Reveal>
        <NoteAside title="Regulatory status">
          RAAI is voluntary, principle-based guidance; existing obligations continue to apply. The
          frameworks below are Krim&rsquo;s reading of it; the four-question framework is{' '}
          <span className="text-ink">not an RBI-prescribed checklist</span>. The MRM Guidance
          separately sets out expectations for regulated
          {/* VERIFIED 2026-12-17 against the final 3 Dec MRM text at source [2]
              (rbi.org.in/scripts/bs_viewcontent.aspx?Id=5240), not the earlier
              consultation draft: 54 opens "In respect of generative, agentic or
              other emerging categories of AI models"; 56 is "Robust human
              oversight and appropriate risk mitigants"; 57-59 cover automation
              bias, oversight expertise and periodic review. That is agent scope
              and oversight. Do not widen this span without reading it again. */}
          entities, including agent scope and oversight (paragraphs 54&ndash;59).
        </NoteAside>
      </Reveal>

      <Reveal>
        <NoteH2 id="authority">Permission is a separate decision</NoteH2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          A model may be capable of drafting a message, recommending a repayment arrangement or
          updating a customer record. That capability does not automatically confer permission to
          act. The controls should reflect{' '}
          <span className="text-ink">the consequences of the action</span>, not merely the
          sophistication of the model.
        </p>
        <Statement />
      </Reveal>

      <Reveal>
        <ControlBoundary />
      </Reveal>

      <Reveal>
        <p className="font-sans text-body text-ink-2">
          An agent might be allowed to send an approved reminder, but required to escalate a
          request for revised loan terms. The control must be enforced at the
          point where the action would otherwise affect the customer or the institution&rsquo;s
          systems.
        </p>

        <NoteH2 id="questions">Before an agent is allowed to act</NoteH2>
        {/* The paragraph span is VERIFIED, 2026-12-17, against the primary
            text. An earlier build pulled it because RBI's HTML notification page
            was truncating at paragraph 67; that page now serves the guidance in
            full (to paragraph 175), and 139-142 were read directly off it:
              139 — the scope of autonomy, "the actions, systems, data and tools
                    to which the AI Agent has access", permissions limited
              140 — boundaries between autonomous action and human approval
              141 — compounded risk across other AI systems, APIs, external tools
              142 — material actions "identified and, where necessary,
                    reconstructed"
            which is exactly the Scope / Authority / Evidence reading below. The
            site publicly claims in /insights/the-model-nobody-can-validate that
            every paragraph reference is checked against the primary text, so do
            not widen this span without reading it again.

            "Guidance VII" is checked off the same page: its contents list reads
            "Guidance VII - Generative and Agentic AI", immediately before
            "Guidance VIII - Customer Protection". */}
        <p className="mt-5 font-sans text-body text-ink-2">
          RAAI takes this up directly, in Guidance VII on generative and agentic AI (paragraphs
          139&ndash;142). Our reading is that four questions deserve particular attention:
        </p>
        <dl className="mt-6 border-t border-soft">
          {QUESTIONS.map((q) => (
            <div
              key={q.term}
              className="grid gap-x-8 gap-y-1 border-b border-soft py-5 md:grid-cols-[minmax(0,10rem)_1fr] md:items-baseline"
            >
              <dt className="font-mono text-label-micro uppercase text-cyan">{q.term}</dt>
              <dd className="font-sans text-body text-ink-2">{q.def}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-sans text-body text-ink-2">
          These controls complement, rather than replace, model evaluation. A highly accurate model
          can still <span className="text-ink">act outside its authority</span>. A permissioned
          system can still make errors within its authority.
        </p>

        <NoteH2 id="evidence">What would an auditor need to see?</NoteH2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Return to the repayment example. Suppose the borrower later disputes what was agreed. The
          lender needs{' '}
          <span className="text-ink">more than a transcript or a dashboard</span> showing that the
          agent completed a task.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          A useful action record could identify the relevant customer interaction, the proposed
          change,{' '}
          <span className="text-ink">the applicable policy version, the authority or approval</span>
          , and the final result.
          Where appropriate, it should include references to supporting records rather than
          duplicating sensitive data.
        </p>

        <NoteFigure
          src={CORRIDOR.src}
          alt={CORRIDOR.alt}
          caption="Years later, one drawer is opened. Everything rests on whether that record can still be shown to be what it was."
          width={CORRIDOR.w}
          height={CORRIDOR.h}
          blur={CORRIDOR.blur}
        />
      </Reveal>

      <Reveal>
        <NotePanel
          label="Illustrative evidence record · not actual customer data"
          caption="Evidence needs to be protected, retrievable and proportionate. Recording everything indiscriminately can create its own privacy and security risks."
        >
          <dl className="border-t border-soft">
            {RECORD.map((r) => (
              <div
                key={r.k}
                className="grid gap-x-8 gap-y-1 border-b border-soft py-4 md:grid-cols-[minmax(0,10rem)_1fr]"
              >
                <dt className="font-mono text-label-micro uppercase text-ink-3">{r.k}</dt>
                <dd className="font-sans text-caption leading-relaxed text-ink-2">{r.v}</dd>
              </div>
            ))}
          </dl>
        </NotePanel>
      </Reveal>

      <Reveal>
        <NoteH2 id="operations">What lenders can do now</NoteH2>
        <p className="mt-5 font-sans text-body text-ink-2">
          RAAI spans governance, lifecycle controls, third-party arrangements and agentic AI,
          among other themes. Rather than starting with a
          new policy document alone, lenders can translate those themes into operational questions.
        </p>
        <ul className="mt-6 space-y-4 font-sans text-body text-ink-2">
          {ACTIONS.map((a) => (
            <li
              key={a.lead}
              className="relative pl-5 before:absolute before:left-0 before:top-[0.62em] before:h-1 before:w-1 before:rounded-full before:bg-ink-3"
            >
              <span className="text-ink">{a.lead}</span> {a.rest}
            </li>
          ))}
        </ul>
        <p className="mt-6 font-sans text-body text-ink-2">
          Technology providers can implement parts of this architecture, but the institution remains
          responsible for its own obligations.
        </p>

        <NoteH2 id="krim">Governance at the point of execution</NoteH2>
        <p className="mt-5 font-sans text-body text-ink-2">
          KrimOS is designed to separate{' '}
          <span className="text-ink">proposing an action from authorising it</span>. The design
          evaluates applicable policy, permissions and risk controls{' '}
          <span className="text-mint">before execution</span> and preserves appropriate evidence of
          the outcome.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Coverage, deployment boundaries and evidence properties are assessed per implementation.
          Alignment with guidance is not a certification of compliance.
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
