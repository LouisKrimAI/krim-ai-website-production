/**
 * /insights/lending-ai-compounds — article body only; the scaffold is
 * ArticleShell, driven by app/insights/_posts.ts.
 * Category: Markets. Closes the September series. Product facts (tuning on the
 * institution's own recorded outcomes, raw data staying in-environment, earned
 * autonomy, record-at-execution) trace to docs/krim-content.md. Kovida is
 * referenced in construction language only, per the claim floor.
 */

import Reveal from '@/components/Reveal'
import { GlassCard } from '@/components/ui'
import ArticleShell, { articleMetadata, postBySlug } from '@/components/ArticleShell'

const POST = postBySlug('lending-ai-compounds')

export const metadata = articleMetadata(POST, {
  description:
    "The case for moving on lending automation is not readiness. It is that the advantage compounds, and none of it accrues until you start.",
})

export default function Page() {
  return (
    <ArticleShell
      post={POST}
      headline="Lending AI compounds. So does waiting."
      image={{ alt: 'A wave of light gathering force across dark water.', objectPosition: '50% 50%', tint: 'cyan' }}
      related={['the-autonomy-dial', 'the-model-that-learns-the-whole-operation']}
      sources={[
        { label: 'EU AI Act: Annex III (high-risk: creditworthiness)', href: 'https://artificialintelligenceact.eu/annex/3/' },
        { label: 'Gartner: agentic-AI project cancellations forecast (2025)', href: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027' },
        { label: 'McKinsey: The state of AI 2024', href: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2024' },
        { label: 'IFC / SME Finance Forum: MSME finance gap', href: 'https://www.smefinanceforum.org/data-sites/msme-finance-gap' },
      ]}
      cta={{
        heading: 'Start with one workflow.',
        body: 'Bring the workflow you would least trust to a machine. We run it through the validation gate on sample data, in a morning, and you keep the verdicts.',
        href: '/contact',
        label: 'Get in touch',
      }}
    >
      <Reveal>
        <p className="font-sans text-body-lg text-ink-2">
          Most urgency in enterprise software is manufactured. A deadline is invented, a
          competitor is invoked, and the buyer is asked to feel late about something that will
          cost exactly the same in March. It is worth being suspicious of the genre, so here is
          the version of the argument with its mechanism showing.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          The case for moving on lending automation rests on four things it produces. Each one
          is cumulative. None can be bought in arrears. And the clock on all four starts with
          your first supervised workflow rather than your contract date.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          What a year of running it leaves behind
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          <span className="text-mint">The model’s read on your book.</span> A generic model has
          never seen your portfolio. A system running inside your perimeter tunes on your
          institution’s own recorded outcomes: which strategies cured, where files stalled,
          where stress surfaced early. Raw data never leaves your environment, and where
          lenders choose to share, only anonymised patterns move. The asset that produces is
          not licensable. It is the residue of your own operating history, and it only exists
          if the operating history was recorded in a form a model could learn from.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-mint">Earned autonomy.</span> Workflows move toward autonomy in
          KrimOS on measured outcomes, one at a time. Six months of clean supervised results is
          not a document you can produce quickly. It is six months. A lender who started two
          quarters ago has an argument now. A lender starting now has one in June.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-mint">The record.</span> Because validation happens before the
          action, the audit trail is written at execution rather than assembled on request.
          That means your start date is also your coverage date. Everything before it stays a
          reconstruction forever, and no amount of later diligence backfills a period the
          system was not watching.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-mint">Institutional precedent.</span> The most underrated of
          the four. The first workflow through a risk committee is slow, adversarial and
          expensive in senior attention. The fifth is a meeting. Organisations do not learn to
          govern AI from a policy document; they learn from having done it once and survived.
        </p>

        <Reveal>
          <GlassCard accent className="my-10 p-8 md:p-10">
            <p className="font-serif text-article leading-snug text-ink">
              The software will still be here next year. The eighteen months of evidence it
              would have produced will not.
            </p>
          </GlassCard>
        </Reveal>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          The part that waits for you
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          The platform itself. Buying it later is the same purchase at roughly the same price,
          and any vendor telling you otherwise is selling scarcity rather than software.
          Nothing about the product gets worse by waiting.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          What waiting costs is the four assets above, all of which are time-denominated. You
          can compress an implementation. You cannot compress a track record.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          The other side of the ledger moves too
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Volume grows and headcount does not. Every quarter the queue lengthens and the
          reachable share of it shrinks, which is the operational version of the credit gap:
          the IFC puts the MSME finance shortfall in the trillions, and a meaningful part of
          that is not risk that cannot be priced but customers who cannot be economically
          served under current cost structures.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          The regulatory clock runs on its own calendar regardless. Credit scoring already sits
          in the EU AI Act’s high-risk tier under Annex III, with obligations applying from
          2 December 2027. India’s model-risk
          expectations are firming up in the same window. Those dates arrive whether or not the
          evidence you would want to show is eighteen months old by then.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          The awkward timing problem
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Put those together and you get the trap most institutions are walking into without
          noticing. The moment you most need a validated operating record is an examination, an
          incident or a supervisory letter. That is also the worst possible moment to begin
          building one, because the record you need is retrospective and the system that
          produces it only works forward.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Meanwhile the failure rate on the alternative path is well documented. Gartner expects
          over 40% of agentic-AI projects to be cancelled by the end of 2027, and McKinsey’s
          survey work keeps finding adoption far ahead of governance. Waiting is not the
          conservative option. It is a bet that the pilot you eventually run will succeed on the
          first attempt, under time pressure, with a regulator already asking.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          Starting is smaller than the decision feels
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          None of this argues for a transformation programme. It argues for one workflow, run
          supervised, on your own book, with every action clearing the validation gate and
          every verdict recorded. Choose the one you would least trust to a machine, because a
          hard workflow that clears the gate is worth more as evidence than an easy one that
          sails through.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Longer term this is also how the wider thing gets built. Kovida, the world lending
          model, is being constructed on exactly this substrate: operations that record what
          they did and why, at the moment they did it. The institutions best placed to benefit
          from it are the ones whose
          operating history is already in a form a model can read. You do not adopt that
          form. You start accumulating it.
        </p>
      </Reveal>
    </ArticleShell>
  )
}
