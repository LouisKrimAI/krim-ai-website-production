/**
 * /insights/the-autonomy-dial — article body only; the scaffold is ArticleShell,
 * driven by app/insights/_posts.ts.
 * Category: Method. The three autonomy modes (Acts alone, Proposes, Reserved;
 * set per workflow/segment/risk band, shifting with measured outcomes) trace to
 * docs/krim-content.md. Renamed Dec 2026 by the owner decks — the FACTS were
 * corrected here, the argument is as published. Regulatory claims trace to Sources.
 */

import Reveal from '@/components/Reveal'
import { GlassCard } from '@/components/ui'
import ArticleShell, { articleMetadata, postBySlug } from '@/components/ArticleShell'

const POST = postBySlug('the-autonomy-dial')

export const metadata = articleMetadata(POST, {
  description:
    "Autonomy is not a yes/no question but a setting a workflow earns: how much, for which workflow, on what evidence, one measured outcome at a time.",
})

export default function Page() {
  return (
    <ArticleShell
      post={POST}
      headline="The autonomy dial."
      image={{ alt: 'An action held in suspension, waiting on a decision.', objectPosition: '50% 45%', tint: 'mint' }}
      related={['anatomy-of-a-validated-action', 'meaningful-human-oversight']}
      sources={[
        { label: 'EU AI Act: Article 14 (human oversight)', href: 'https://artificialintelligenceact.eu/article/14/' },
        { label: 'Federal Reserve: SR 11-7 (model risk management)', href: 'https://www.federalreserve.gov/boarddocs/srletters/2011/sr1107.htm' },
        { label: 'RBI: Guidance on Regulatory Principles for Model Risk Management (issued 3 December 2026)', href: 'https://rbi.org.in/scripts/bs_viewcontent.aspx?Id=5240' },
      ]}
      cta={{
        heading: 'The runtime that validates and learns.',
        body: 'Kendra is where the gate, the operating modes and the record live. It is the part of KrimOS a risk committee spends its time on.',
        href: '/krimos/kendra',
        label: 'Explore Kendra',
      }}
    >
      <Reveal>
        <p className="font-sans text-body-lg text-ink-2">
          In every evaluation there is a meeting where someone asks whether the
          institution trusts AI to act on its loan book. It sounds like the responsible
          question. It is actually an unanswerable one, and unanswerable questions get
          answered no.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Nobody can hold “the loan book” in their head as a single risk. A payment-reminder
          SMS to a current account and a settlement offer to a hardship case are not the same
          decision wearing different clothes. Asked as one yes, autonomy is too large to grant.
          Asked one workflow at a time, on evidence, it becomes an ordinary operational choice.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          Three settings, and none of them is “off”
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          KrimOS has <span className="text-mint">three autonomy modes</span>:{' '}
          <span className="text-ink">Acts alone</span>, where routine work runs inside the
          limits you set; <span className="text-ink">Proposes</span>, where the system puts the
          next step up and a person approves it; and{' '}
          <span className="text-ink">Reserved</span>, where the work stays with people. Override,
          suspend and audit sit outside all three, independent of the agent: review queues with
          role-based approval, and nothing resumes without a person.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          The mode is set per workflow, per segment or per risk band, and it is a runtime
          parameter rather than a deployment. The same institution can let early-stage
          delinquency reminders act alone on Monday and keep restructuring conversations
          Reserved indefinitely, because those are different risks and there was never
          a reason to answer them together.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          How a workflow earns its way up
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Autonomy in KrimOS is granted against measured outcomes on your own book, not against
          a vendor’s benchmark. A workflow starts supervised. It accumulates a history: how
          often it was right, where it hit amber, what the humans who reviewed it changed. When
          the record is boring enough, the dial moves.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          This is slower than a switch and it is the only version a risk committee has ever
          approved. It also has a property a switch does not: the evidence is portable inside
          the institution. When collections has run six months of clean supervised outcomes,
          that is the argument servicing uses to start its own dial moving. The precedent
          compounds.
        </p>

        <Reveal>
          <GlassCard accent className="my-10 p-8 md:p-10">
            <p className="font-serif text-article leading-snug text-ink">
              Turning the dial up changes who watches. It never changes what is checked.
            </p>
          </GlassCard>
        </Reveal>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          The dial only works because the gate doesn’t move
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          This is the part that gets misread most often, so it is worth being blunt about.
          Moving a workflow toward autonomy does not relax its compliance checks. Every action
          at every setting still passes the same validation gate before it executes, still
          returns <span className="text-mint">pass</span>, <span className="text-gold">amber</span>{' '}
          or fail, and still leaves the same record. What the dial governs is human attention:
          how much of it each action consumes, and at what point in the action’s life.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          A workflow set to Acts alone has not been trusted to be lawful. It has been trusted
          to be routine. Amber still lifts the exceptional case out of the flow and puts it in
          front of a person, which is why autonomy at the top of the dial still costs your team
          judgment work and nothing else.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          Loosening is earned. Tightening is instant.
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          The asymmetry is deliberate, and the regulators asked for it in almost these words.
          Article 14 of the EU AI Act requires that a person overseeing a high-risk system be
          able to intervene or interrupt it. RBI’s 2026 model-risk Guidance asks for humans in
          command with a working off-switch. SR 11-7 has expected effective challenge of a
          model you rely on since 2011.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          A dial that takes an engineering ticket to turn down satisfies none of that. In
          KrimOS the mode is a runtime parameter, set per workflow rather than per deployment.
          The reason to build it that way is not the clause. It is that
          a control nobody can reach in the ninety seconds that matter is not a control.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Which leaves the original meeting with a better question. Not whether you trust AI
          with your loan book, but which single workflow you would let run supervised on Monday
          — and what it would have to show you before you stopped watching.
        </p>
      </Reveal>
    </ArticleShell>
  )
}
