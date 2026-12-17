/**
 * /insights/anatomy-of-a-validated-action — article body only; the scaffold
 * (hero, JSON-LD, panel, keep-reading, sources, CTA) is ArticleShell, driven
 * by app/insights/_posts.ts.
 * Category: Method. Product facts trace to docs/krim-content.md (Kriya MAKE_CALL
 * worked example; Krim-Nyāya 33 validators / three families / pass-amber-fail;
 * exception queue; Krim-Ledger). Regulatory claims trace to Sources.
 */

import Reveal from '@/components/Reveal'
import { GlassCard } from '@/components/ui'
import ArticleShell, { articleMetadata, postBySlug } from '@/components/ArticleShell'

const POST = postBySlug('anatomy-of-a-validated-action')

export const metadata = articleMetadata(POST, {
  description:
    "One outbound call to a borrower in arrears, walked from intent to dial tone: every check that stands between the two, and the record on the other side.",
})

export default function Page() {
  return (
    <ArticleShell
      post={POST}
      headline="Anatomy of a validated action."
      image={{ alt: 'A gate of light standing across a dark corridor.', objectPosition: '50% 45%', tint: 'cyan' }}
      related={['audit-after-the-fact-is-a-confession', 'the-agent-isnt-the-hard-part']}
      sources={[
        { label: 'TCPA: 47 U.S.C. §227 (statutory damages)', href: 'https://www.law.cornell.edu/uscode/text/47/227' },
        { label: 'FDCPA: 15 U.S.C. §1692k (civil liability)', href: 'https://www.law.cornell.edu/uscode/text/15/1692k' },
        { label: 'RBI FREE-AI Committee Report (August 2025)', href: 'https://www.rbi.org.in/scripts/PublicationReportDetails.aspx?UrlPage=&ID=1380' },
      ]}
      cta={{
        heading: 'See the gate run on your own workflow.',
        body: 'A working session takes a morning. We put one of your real workflows through the validation gate on sample data, and you watch every verdict land.',
        href: '/contact',
        label: 'Get in touch',
      }}
    >
      <Reveal>
        <p className="font-sans text-body-lg text-ink-2">
          “Validated before it acts” is a phrase that survives a slide and dies in a room.
          Everyone nods. Almost nobody pictures it. So take the most ordinary action in
          lending and follow it the whole way: an outbound call to a borrower twelve days
          into arrears, from the moment the system decides to place it to the moment the
          line rings.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          The action is smaller than you think
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          A co-worker in KrimOS does not “make a call” the way a person does. It composes the
          call from a <span className="text-ink">Kriya primitive</span>, one of{' '}
          <span className="text-mint">500+ credit-native primitives across 20+ domains</span>{' '}
          that make up the vocabulary every co-worker is built from. The primitive is called
          MAKE_CALL, and it is deliberately unglamorous: it takes an account, a number, a
          caller ID, a maximum duration and an optional script; it returns a call ID, a
          status, a duration, a transcript, a recording, a sentiment reading and a
          right-party-contact flag.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          That granularity is the whole design. An action defined this tightly can be checked
          before it happens, metered while it happens, and attributed afterwards. An action
          defined loosely — “handle the delinquency” — cannot be checked at all, which is why
          most agent demos have nothing to show a risk committee. The smallest thing you can
          validate sets the largest thing you can trust.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          What stands between intent and dial tone
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          Before the primitive dials, it clears a set of checks that have nothing to do with
          whether calling is a good idea and everything to do with whether it is{' '}
          <span className="text-ink">permitted</span>. Is there consent on file for this
          number, of the kind this contact requires? Is it inside calling hours in the
          borrower’s own timezone, not the operation’s? Has this account already been
          contacted more times this week than the contact-frequency rules allow? Is the number
          on a do-not-call registry?
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          Those checks run in <span className="text-ink">Krim-Nyāya</span>, the validation
          runtime inside Kendra. Its logic is structured in{' '}
          <span className="text-mint">three families</span> derived from Mithila’s Navya-Nyāya
          tradition of formal predicate reasoning, across 33 validators, and every one of them
          returns the same three-valued verdict:{' '}
          <span className="text-mint">pass</span>, <span className="text-gold">amber</span> or{' '}
          fail. The runtime cannot route around itself. There is no execution path that skips
          the gate, because the action never calls the gate. It arrives through it.
        </p>

        <Reveal>
          <GlassCard accent className="my-10 p-8 md:p-10">
            <p className="font-serif text-article leading-snug text-ink">
              A system’s honesty shows in what it does when it isn’t sure. Everything else is
              just what it does on a good day.
            </p>
          </GlassCard>
        </Reveal>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          Three verdicts, three different mornings
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          <span className="text-mint">Pass</span> is the quiet one. The call proceeds, carrying
          with it the reasoning that cleared it, so the record of why this contact was allowed
          exists before the phone rings rather than after someone asks.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-ink">Fail</span> is blocked, and it is blocked loudly. The
          action lands in an exception queue with the rule that stopped it and that rule’s
          reasoning attached. Your operations team does not receive a silent absence of a call.
          They receive a specific sentence about a specific account.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          <span className="text-gold">Amber</span> is the verdict worth choosing a vendor over.
          It means the runtime has established that it does not know: the consent record is
          ambiguous, the timezone is contested, the hardship flag on the account changes what
          this contact means. Amber does not guess and it does not proceed. It routes the
          action to a person in Kupa Desk with the uncertainty spelled out, so the human sees the cases
          that need judgment and not the ones that do not.
        </p>

        <h2 className="mt-12 font-serif text-article leading-tight text-ink">
          What exists on the other side
        </h2>
        <p className="mt-5 font-sans text-body-lg text-ink-2">
          When the call ends, the institution holds a record it never had to assemble:{' '}
          <span className="text-ink">Krim-Ledger</span> has captured every validation decision
          taken along the way, including the passes. The passes are not padding. A log of only
          the blocks tells an examiner what you caught; a log that includes the passes tells
          them what you checked, which is the question they are actually asking.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          The stakes under this one call are not abstract. TCPA statutory damages run per
          violation and treble for willful conduct, and the FDCPA governs whether a collector
          may make this contact at all. Multiply a per-violation exposure by the volume an
          automated system reaches in an afternoon and the arithmetic explains why lenders have
          kept AI away from the moments that matter. In August 2025 the RBI’s
          FREE-AI committee rejected black-box decisioning outright and asked for
          explainability, human review, and a customer’s ability to challenge an AI decision.
          Every one of those asks is answered by something that happened before the phone rang.
        </p>
        <p className="mt-5 font-sans text-body text-ink-2">
          That is the entire argument, and it fits inside one phone call. The evidence a
          regulator wants is not a report you produce under pressure. It is the residue of a
          system that could not have acted without producing it.
        </p>
      </Reveal>
    </ArticleShell>
  )
}
