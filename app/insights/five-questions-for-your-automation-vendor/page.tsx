/**
 * /insights/five-questions-for-your-automation-vendor — article body only; the
 * scaffold is ArticleShell, driven by app/insights/_posts.ts.
 * Category: Risk. A buyer-side diligence framework. Product claims trace to
 * docs/krim-content.md; regulatory claims trace to Sources.
 */

import Reveal from '@/components/Reveal'
import { GlassCard } from '@/components/ui'
import ArticleShell, { articleMetadata, postBySlug } from '@/components/ArticleShell'

const POST = postBySlug('five-questions-for-your-automation-vendor')

export const metadata = articleMetadata(POST, {
  description:
    "Five diligence questions that separate a system a regulated lender can adopt from one that stalls in the risk committee. The weak answers reveal most.",
})

export default function Page() {
  return (
    <ArticleShell
      post={POST}
      headline="Five questions for your automation vendor."
      eyebrowTone="gold"
      image={{ alt: 'A luminous mind held in a lattice of moving data.', objectPosition: '50% 38%', tint: 'cyan' }}
      related={['the-agent-isnt-the-hard-part', 'your-compliance-team-is-right']}
      sources={[
        { label: 'Federal Reserve: SR 11-7 (model risk management)', href: 'https://www.federalreserve.gov/boarddocs/srletters/2011/sr1107.htm' },
        { label: 'EU AI Act: Article 14 (human oversight)', href: 'https://artificialintelligenceact.eu/article/14/' },
        { label: 'RBI: Guidance on Regulatory Principles for Model Risk Management (issued 3 December 2026)', href: 'https://rbi.org.in/scripts/bs_viewcontent.aspx?Id=5240' },
        { label: 'Gartner: agentic-AI project cancellations forecast (2025)', href: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027' },
      ]}
      cta={{
        heading: 'Ask us the five, on your own workflow.',
        body: 'A working session takes a morning. Bring the workflow you would least trust to a machine and watch every verdict, every reason, every record.',
        href: '/contact',
        label: 'Get in touch',
      }}
    >
      <Reveal>
        <p className="font-sans text-body-lg text-ink-2">
          A demo is a performance. It is built, rehearsed and lit to be impressive, and it
          almost always is. Diligence is the opposite discipline: slow, unglamorous, and the
          only part of the process that predicts what happens eighteen months later. Gartner
          expects over 40% of agentic-AI projects to be cancelled by the end of 2027. Very
          few of those will be cancelled because the demo was bad.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Five questions separate a system a regulated lender can actually adopt from one that
          will stall in front of the risk committee. Ask them of everyone you are evaluating.
          Ask them of us. The weak answers are more useful than the strong ones, because a
          weak answer to any of these is not a gap in the roadmap. It is a gap in the
          architecture, and architecture is the thing vendors cannot add later.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          1. What checks an action before it executes?
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          <span className="text-mint">A strong answer</span> names a gate, a verdict and a
          recorded reason, and explains why the execution path cannot go around it.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-gold">A weak answer</span> describes guardrails in the prompt,
          a policy document the model was trained on, or a monitoring dashboard. Those are all
          descriptions of things that happen near the action rather than in front of it.
          Monitoring tells you an action was wrong. It runs after the only moment you could
          have done something about it.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          2. What happens when the model is uncertain?
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          <span className="text-mint">A strong answer</span> has a third state. The action
          waits for a person, with the specific uncertainty attached, and the person sees the
          handful of cases that need judgment rather than a firehose of everything.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-gold">A weak answer</span> is a confidence threshold. Below
          the line it stops, above the line it proceeds, and nothing in the system knows the
          difference between “probably fine” and “I have never seen this before.” A binary
          system under uncertainty does not become cautious. It becomes confident and wrong,
          which is the failure mode that ends pilots.
        </p>

        <Reveal>
          <GlassCard accent className="my-10 p-8 md:p-10">
            <p className="font-serif text-article leading-snug text-ink">
              Five questions beat five demos. The demo shows you the best day the system will
              ever have. These show you the worst one.
            </p>
          </GlassCard>
        </Reveal>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          3. Show me the audit trail for one decision.
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          <span className="text-mint">A strong answer</span> produces it in the room, on a
          single ordinary action, and the record includes the checks that passed as well as
          the ones that did not.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-gold">A weak answer</span> asks for a week. Anything assembled
          on request is a reconstruction, and reconstructions have gaps precisely where the
          pressure is. Watch for the tell in the verb: a vendor who says they can{' '}
          <span className="text-ink">pull together</span> the trail is telling you the trail
          does not exist yet. Both SR 11-7 and RBI’s 2026 model-risk Guidance assume a record
          that was already there.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          4. Where does our data live?
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          <span className="text-mint">A strong answer</span> starts inside your boundary:
          on-premise, hybrid with the data staying in-house, or managed within your own
          jurisdiction, and nothing crossing without your decision.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-gold">A weak answer</span> starts with “our cloud” and
          reassures you about encryption. Encryption is a control on data you have already
          exported. Ask the follow-up that settles it: does a borrower’s information reach a
          third-party model provider at any point in the loop, and can you prove it does not?
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          5. How much of the lifecycle do you cover?
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          <span className="text-mint">A strong answer</span> is the whole loan: acquisition,
          origination, underwriting support, disbursement, servicing, collections, closure,
          on one record.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-gold">A weak answer</span> is one excellent stage. Point tools
          are often genuinely good at the stage they own, and they still leave you integrating
          five of them, reconciling five audit trails, and explaining to an examiner why the
          loan changes identity every time it moves. The value in lending automation sits in
          the handoffs, which is exactly where a stage-shaped product ends.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          Each one tests the foundation
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Each one tests something that has to be true at the foundation. A gate cannot be
          bolted onto a system that was designed to act first. A third verdict cannot be
          retrofitted into a binary runtime. An audit trail produced at execution cannot be
          backfilled. A deployment boundary cannot be moved after the architecture assumes a
          shared cloud. Lifecycle coverage cannot be acquired by integration alone.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          We built KrimOS to answer all five on day one, which is why we are comfortable
          handing you the list to use against us. Every action passes a validation gate that
          returns <span className="text-mint">pass</span>, <span className="text-gold">amber</span>{' '}
          or fail with the reason recorded; amber waits for a person; the record is written at
          execution; the system runs inside your perimeter; and it is built for the whole loan
          rather than one stage of it. If a
          vendor stumbles on one of these, that is worth knowing in the first meeting rather
          than the fourth quarter.
        </p>
      </Reveal>
    </ArticleShell>
  )
}
