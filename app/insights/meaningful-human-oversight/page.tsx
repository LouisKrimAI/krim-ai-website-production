/**
 * /insights/meaningful-human-oversight — article body only; the scaffold is
 * ArticleShell, driven by app/insights/_posts.ts.
 * Category: Problem. Product facts (amber routing to Kupa Desk, the human contact
 * centre alongside the AI one, supervisors seeing both) trace to
 * docs/krim-content.md. Regulatory claims trace to Sources.
 */

import Reveal from '@/components/Reveal'
import { GlassCard } from '@/components/ui'
import ArticleShell, { articleMetadata, postBySlug } from '@/components/ArticleShell'

const POST = postBySlug('meaningful-human-oversight')

export const metadata = articleMetadata(POST, {
  description:
    "The major AI regimes in lending all require meaningful human oversight. Most deployments satisfy it with a signature at the end of a queue.",
})

export default function Page() {
  return (
    <ArticleShell
      post={POST}
      headline="Meaningful human oversight, meant literally."
      image={{ alt: 'A supervisor’s control room, human and machine work on one wall.', objectPosition: '50% 50%', tint: 'mint' }}
      related={['the-autonomy-dial', 'your-compliance-team-is-right']}
      sources={[
        { label: 'EU AI Act: Article 14 (human oversight)', href: 'https://artificialintelligenceact.eu/article/14/' },
        { label: 'EU AI Act: Annex III (high-risk: creditworthiness)', href: 'https://artificialintelligenceact.eu/annex/3/' },
        { label: 'RBI FREE-AI Committee Report (August 2025)', href: 'https://www.rbi.org.in/scripts/PublicationReportDetails.aspx?UrlPage=&ID=1380' },
        { label: 'Federal Reserve: SR 11-7 (model risk management)', href: 'https://www.federalreserve.gov/boarddocs/srletters/2011/sr1107.htm' },
      ]}
      cta={{
        heading: 'Where supervisors actually stand.',
        body: 'The AI workforce and the human floor on one screen, with every held action, and the reason it was held, in front of the person who has to decide it.',
        href: '/krimos/kula',
        label: 'Explore Kupa Desk',
      }}
    >
      <Reveal>
        <p className="font-sans text-body-lg text-ink-2">
          Every serious AI regime touching lending asks for human oversight, and almost every
          one of them puts an adjective in front of it. Article 14 of the EU AI Act says{' '}
          <span className="text-ink">effective</span>. The industry reads past the adjective
          and builds the noun.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          What gets built is a queue. The model decides, the decision joins a review list, and
          a person works down the list approving items at whatever rate the list is growing.
          That satisfies an org chart. Whether it satisfies the rule is a question most
          deployments have not seriously asked themselves.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          A person at the end of a conveyor belt
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Give a reviewer four hundred items an hour and something predictable happens. They
          stop evaluating and start clearing. The approvals keep arriving, the model keeps
          being right often enough to make scrutiny feel wasteful, and the review becomes a
          motion rather than a judgment.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          The drafters saw this coming. Article 14 does not merely ask that a human be
          present; it asks that the person be able to understand the system’s capacities and
          limits, remain alert to the tendency to over-trust automated output, interpret that
          output correctly, and intervene or stop the system. Read as a specification rather
          than a formality, that is a demand about{' '}
          <span className="text-ink">what the human can actually see and do</span>, and a
          conveyor belt fails it on every clause.
        </p>

        <Reveal>
          <GlassCard accent className="my-10 p-8 md:p-10">
            <p className="font-serif text-article leading-snug text-ink">
              Oversight that scales with volume is a signature at the end of a queue.
            </p>
          </GlassCard>
        </Reveal>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          The other regimes converge on the same reading
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Credit scoring already sits in the EU AI Act’s high-risk tier under Annex III, so
          the oversight duty is not optional for anyone lending into Europe. In August 2025
          the RBI’s FREE-AI committee rejected black-box decisioning and asked for
          explainability, human review, and a customer’s ability to challenge an AI decision.
          US model-risk guidance has expected <span className="text-ink">effective challenge</span>{' '}
          of any model you rely on since SR 11-7 in 2011. The UK has no AI rulebook at all and
          arrives in the same place from a different direction, because a named senior manager
          remains personally accountable for what the system does.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Each one, in its own words, asks for a person who can genuinely
          influence the outcome, in time, on the cases where it matters.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          Which makes it a volume problem first
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          A reviewer cannot exercise judgment across everything. They can exercise it across
          the exceptions, if something reliable decides what counts as one. That is the work
          the <span className="text-gold">amber</span> verdict does in KrimOS. When the
          validation gate establishes that it does not know — the consent record is ambiguous,
          a hardship flag changes what this contact means — the action stops and routes to a
          person in Kupa Desk with the specific uncertainty attached.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          The supervisor is handed the actions that are genuinely difficult, each arriving with
          the reason it is difficult.
          Attention stops being rationed and starts being aimed, and the review becomes a
          judgment again because there is finally time to make one.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          Both workforces, one screen
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          There is a practical failure mode underneath the regulatory one. In most lenders the
          AI runs in a new system and the people run in the old one, and the supervisor
          responsible for both has two screens and no shared picture. Oversight loses to
          tab-switching long before it loses to automation bias.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          KrimOS runs the human contact centre alongside the AI one:{' '}
          <span className="text-mint">one desktop</span>, AI-assisted calling for the agents on
          the floor, and supervisors watching both workforces in the same place. The AI absorbs
          the volume. Your people get the calls that need a person, arriving with the context
          already gathered.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          This is what the operation would want anyway, regulator or no regulator. Your best collectors were never valuable because they could dial quickly, and
          a system that hands them the hard conversations and keeps the routine ones off their
          desk is buying you the version of them you were paying for all along.
        </p>
      </Reveal>
    </ArticleShell>
  )
}
