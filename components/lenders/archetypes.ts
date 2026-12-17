/**
 * Lending-institution archetypes — the content for /lenders.
 *
 * WHY THIS PAGE EXISTS. The Lending column answers what is lent
 * (/loan-products) and who operates it (/solutions, by role). Nobody answered
 * what KIND of institution is doing the lending. That is this page's axis.
 *
 * ────────────────────────────────────────────────────────────────────────────
 * THE CLAIM FLOOR — read before touching a word of this file.
 *
 * ONLY CANON CO-WORKER NAMES. `Karta-Risk` and `Karta-Decide` are the only
 * two named Karta in docs/krim-content.md (line 187). On 2026-12-16 this file
 * was found shipping THREE more: `Karta-Audit`, `Karta-Cure` and
 * `Karta-Report`, which appear in NO current canon. They survive in
 * sales-foundations/PRODUCT-TRUTH.md:86-88, inside an eight-name roster that
 * is a stale snapshot of the retired /platform/karta page — the same roster
 * whose count the house already recorded as unverifiable, on a page that
 * still lists the four retired autonomy modes. Do NOT restore them from
 * there. They are gone. Never name a co-worker that canon does not name, and never
 * let the named ones accumulate: a roster of five reads as a catalogue with a
 * count, and the count is not claimable. Krim-* Kendra modules (Ledger,
 * Govern, Karya, Nyāya) are canon and may be named.
 *
 * NO DEPLOYMENT DEFAULT PER ARCHETYPE. The `deployment` field was removed on
 * 2026-12-16 for the same reason the figures are quarantined. Canon
 * (docs/krim-content.md:555-557) keys the three modes to institution SIZE —
 * sovereign on-prem for Tier-1 banks, hybrid for mid-market, managed for
 * fintechs and pilots. Re-keying them to institution TYPE invented three of
 * six mappings (a mortgage lender is not a Tier-1 bank; canon's own logic puts
 * a small-ticket field operation in managed, not hybrid). Deployment is
 * correctly rendered against size on components/lending/LendingBody.tsx and on
 * /trust. It does not belong on this axis at all.
 *
 * NO MODELLED-IMPACT FIGURE APPEARS IN AN ARCHETYPE. Not in a definition,
 * not in a constraint, not in a scene. This is not caution, it is a
 * correctness rule, and three independent reviews on 2026-12-07 reached it
 * separately:
 *
 * (The rule governs MODELLED ECONOMICS, which is what cannot survive a change
 * of institution. A canon-verbatim capability fact may carry a number — the
 * "50+ global languages, 13+ of them Indian" line is capability, not
 * economics, and is true of the product regardless of who runs it. An
 * invented specific about the buyer's own world is banned outright: "four
 * teams touch one account" shipped on 2026-12-07 and was caught in review.)
 *
 *   The canon impact table (docs/krim-content.md:503-517) is modelled on ONE
 *   institution — a mid-sized NBFC, 100,000 active loans, at full deployment.
 *   Re-sorting its figures into institution buckets ("KYC under 30 min" filed
 *   under digital lenders, "1.8x the volume" under Tier-1 banks) asserts six
 *   things canon states once. Canon itself says so at line 505: the reason to
 *   scale on live account count is that "staffing per rupee varies more than
 *   thirtyfold across lender types" — lender type is the model's single
 *   largest source of variance, so a figure cannot be carried across it.
 *
 *   The /loan-products precedent does NOT extend here. That page may apply a
 *   range "where the product's own mechanics make it relevant" (line 266)
 *   because the modelled SUBJECT is held constant — all those products sit on
 *   the same NBFC's book. Varying the institution replaces the model's
 *   independent variable. (And note the shipped page went further still: it
 *   quotes no numbers at all, even where canon allowed them.)
 *
 * Every figure therefore lives in ONE shared band in LendersBody §5, under the
 * modelled frame, stated once. What an archetype carries instead is
 * architecture-true mechanics, which need no frame because they describe the
 * system rather than an institution's economics.
 *
 * ALSO BANNED HERE:
 *  - "case study", "results", "typical impact", "in practice", "we've seen".
 *    A case study means a customer. There are none on this site.
 *  - Singular anonymised subjects in the past tense ("a Tier-1 bank reduced
 *    ..."). Past tense + singular article IS the B2B customer-under-NDA
 *    convention, and reads as a deployment claim whatever the label says.
 *  - Any coverage or presence implication. The set is a map of the market,
 *    never a roster. No "the six kinds of lender we serve", no counts of
 *    institutions, no market-presence line in a panel. The count was also
 *    removed from the route's meta description and ItemList name on
 *    2026-12-16; do not reintroduce it there either.
 *  - "inclusion lender" as a name. It imports the access framing that
 *    docs/WORLD-LENDING-MODEL-THESIS.md gates behind borrower-welfare
 *    measurement. Microfinance is named for its mechanics and its conduct
 *    bar, never for unlocking access.
 *  - Karta co-worker counts, KWU rates, per-archetype validator counts.
 *  - India-only rails. eNACH is an NPCI rail and EMI is Indian usage; the
 *    canon mandate figures are modelled on eNACH, so they stay off a
 *    region-neutral page entirely rather than being silently re-railed.
 *    ("1-90 days past due" is canon's DPD band rendered region-neutrally,
 *    which is allowed; the acronym itself is not.)
 *
 * ────────────────────────────────────────────────────────────────────────────
 * NAMING. Names use the noun the reader uses about THEMSELVES, in every
 * market. Corrected 2026-12-16:
 *   - "Specialty lenders" was a US capital-markets coinage. An Indian risk
 *     officer says "we're an NBFC" and never "we're a specialty lender", and
 *     NBFCs are one of only two institution categories canon's own audience
 *     line names (krim-content.md:30, "banks and NBFCs"). Now "Non-bank
 *     lenders", which is correct in every market, with the licence terms in
 *     the definition where they can be qualified per region.
 *   - "Banks and credit unions" led on a US/UK/Commonwealth institution that
 *     does not exist in India. Now "Banks", with credit unions and
 *     co-operatives in the definition.
 *   - "Community and microfinance" led on "community", a US CDFI word doing
 *     no work elsewhere. Now "Microfinance lenders".
 * If this page forks per region (the LoanProductsBody `families` prop
 * pattern), `name` and `definition` are the fields that change — and India
 * should lead with NBFCs rather than banks.
 *
 * ────────────────────────────────────────────────────────────────────────────
 * CHARACTER BUDGETS (a budget is checkable in review; "about the same
 * length" is not — HOUSE-STYLE §14). Governed by the narrowest column the
 * slot ever renders in.
 *
 *   name          <= 26   MEASURED 2026-12-15, not estimated. The name renders
 *                         as a 14px mono uppercase label. At the 290px lg track
 *                         all six hold one line. At 375 the ledger stacks and
 *                         the label track is 243px less a hanging index and its
 *                         gap, so anything over ~209px takes two lines, which is
 *                         fine there because the rows are stacked and no name
 *                         rags against another. Keep <= 26 so the lg ledger
 *                         stays one line.
 *   definition    <= 80   two lines at 1024
 *   constraint    <= 96   three lines at 1024; all rows within +/-1 line
 *   scene.title   <= 34   one line at 768 (hard ceiling 38). One sanctioned
 *                         overrun: 'Underwriters see the judgment calls' (35),
 *                         kept on both critics' advice — it is the sharpest
 *                         line in its band and still inside the ceiling.
 *   scene.body    <= 92   two lines at 768 (hard ceiling 95)
 *
 * TWO SCENES PER ARCHETYPE, not three. Cut from three on 2026-12-16: the
 * bands ran to 46% of the page's height while the argument they illustrate
 * got 8%, and eighteen scenes selling the same four Kendra modules read as
 * pattern-lock (HOUSE-STYLE §13). Two is the budget. Do not grow it back.
 *
 * `**double-stars**` wrap the one phrase per line that renders in bright ink
 * (HOUSE-STYLE §10: bright ink = emphasis). One per sentence at most, on the
 * load-bearing phrase, never on a whole clause.
 */

export type Scene = {
  /** Names what the thing IS in its first words (HOUSE-STYLE §13). Never a
   *  riddle, never a mood line, never opens with a count. */
  title: string
  /** One sentence of real mechanism. Architecture-true, so it needs no
   *  modelled frame. */
  body: string
}

export type Archetype = {
  key: string
  /** The noun this institution uses about itself. Licence terms that are
   *  market-specific live in `definition`, where they can be qualified. */
  name: string
  /** What this institution IS, plainly. */
  definition: string
  /** Where the lifecycle's load actually sits for this institution — the
   *  page's thesis, made concrete per row. This is the field the reader came
   *  for, so it renders as the page's largest body text. */
  constraint: string
  /** The exact substring of `constraint` that carries the pressure, lit in cyan
   *  so six rows can be compared on one field at a glance. MUST appear verbatim
   *  in `constraint` — the view splits on it and renders the sentence unchanged
   *  if it does not match, so a typo degrades to plain text rather than
   *  corrupting the copy. Keep it to a phrase; lighting a whole sentence lights
   *  nothing.
   *
   *  BUDGET: 3-6 words, and a noun or adverbial phrase that is legible on
   *  its own --
   *  never a full clause. The six are read as a column, so they only work as a
   *  comparison if they are the same KIND of thing at roughly the same length.
   *  Lighting half a sentence breaks the scan. */
  lit: string
  scenes: readonly [Scene, Scene]
}

export const ARCHETYPES: readonly Archetype[] = [
  {
    key: 'banks',
    name: 'Banks',
    definition: 'Deposit-funded lenders, credit unions included, running **many products and desks**.',
    constraint:
      'Several teams touch one account and each keeps its own note of why. Defending the decision takes longest.',
    lit: 'its own note of why',
    scenes: [
      {
        title: 'One account, one record',
        body: 'Every co-worker action lands in Krim-Ledger with **the reasoning that produced it**.',
      },
      {
        title: 'A rule change reaches every desk',
        body: 'Krim-Govern holds your rules in **one hierarchy**, so a change reaches every product at once.',
      },
    ],
  },
  {
    key: 'specialty',
    // "Non-bank lenders" is correct in every market Krim names. The licence
    // terms sit in the definition, where a regional fork can swap them for
    // NBFC / finance company / finance house without touching the ledger.
    name: 'Non-bank lenders',
    definition: 'NBFCs and finance companies, **wholesale-funded**, built around a few products.',
    constraint:
      'The book grows faster than the people servicing it, so throughput per person is what binds.',
    lit: 'throughput per person',
    scenes: [
      {
        title: 'Underwriters see the judgment calls',
        body: 'Co-workers clear the policy checks and **assemble the file** before an underwriter opens it.',
      },
      {
        title: 'Co-lending with its own record',
        body: 'Each arrangement, its split and the **three-party signing** sit on the loan itself.',
      },
    ],
  },
  {
    key: 'digital',
    name: 'Digital-first lenders',
    definition:
      'Lenders that acquire, decide and disburse **inside an app or a checkout**.',
    constraint:
      'The whole lifecycle has to finish while the customer is still on the page.',
    lit: 'still on the page',
    scenes: [
      {
        title: 'Checks that run inline',
        body: 'Identity, document and bureau checks clear **inside the journey**, while the customer waits.',
      },
      {
        title: 'Kira stays with the borrower',
        body: 'Kira holds the relationship **from application to payoff**, so servicing never restarts it.',
      },
    ],
  },
  {
    key: 'vehicle',
    name: 'Vehicle and dealer finance',
    definition:
      'Secured lending written at **a counter you do not own**, then serviced for years.',
    constraint:
      'The sale happens at the dealer, and whatever is left unfinished there surfaces later.',
    lit: 'whatever is left unfinished there',
    scenes: [
      {
        title: 'The file finished at the counter',
        body: 'Documents, signatures and the payment instruction complete **while the customer is there**.',
      },
      {
        title: 'The collateral step stays yours',
        body: 'Karta-Decide sequences the steps; **acting on security** remains your team’s decision.',
      },
    ],
  },
  {
    key: 'mortgage',
    name: 'Mortgage and home finance',
    definition:
      'Lenders whose relationship with a borrower **outlives the systems it began on**.',
    constraint:
      'Most of the work arrives years after the loan was written, long after the team changed.',
    lit: 'long after the team changed',
    scenes: [
      {
        title: 'Scheduled work that fires on time',
        body: 'Krim-Karya owns **when work runs**, so reviews and statutory dates arrive without a minder.',
      },
      {
        title: 'A record that outlives the staff',
        body: 'The reasoning stays in the ledger, so **a decision from years ago** still explains itself.',
      },
    ],
  },
  {
    key: 'community',
    name: 'Microfinance lenders',
    definition:
      'Small-ticket lenders working through **field officers and borrower groups**.',
    constraint:
      'The conduct bar is the highest in lending and the operation is the most human.',
    lit: 'conduct bar is the highest',
    scenes: [
      {
        title: 'Every contact inside the rules',
        body: 'Contact windows, consent and recovery-agent norms are checked **before the call is placed**.',
      },
      {
        title: 'The borrower’s own language',
        body: 'Kira speaks with borrowers in **50+ global languages**, 13+ of them Indian, by voice or message.',
      },
    ],
  },
]

/**
 * The one shared figure band. Every value is a VERBATIM currency-neutral
 * metric from docs/krim-content.md's Proof — impact table, carrying the
 * modelled frame once, in `IMPACT_FRAME` below.
 *
 * These four were chosen because they are the only canon metrics NOT already
 * rendered elsewhere on the site. Verified 2026-12-07: ProofBand carries
 * 1.8x / 26.5% / 60% / under-30-min / 2-in-3, LendingBody carries 5-10x /
 * 2-in-3 / 26.5%, and /solutions carries 41% / 12 seconds / 1.8x / under-30-
 * min. A page that reprinted those would be a re-skin of the homepage, and
 * worse, a reader who met 26.5% ten minutes ago would read it here as a
 * finding about one archetype.
 *
 * EACH CLAUSE STATES CANON'S OWN POPULATION. Corrected 2026-12-16, where the
 * page had quietly narrowed two of them (krim-content.md:536, 538):
 *  - collections reach is over DPD 1-90, NOT "early arrears", which
 *    conventionally means 1-30 and so overstated the result by shrinking the
 *    population it was measured over
 *  - 65% is the RIGHT-PARTY CONTACT RATE, a rate over connected calls, not
 *    over calls dialled. "of calls reaching the person who owes" claimed that
 *    65% of all dials connect
 *  - -45% is canon's "cost to serve", not the cost of running the whole
 *    lifecycle
 *
 * DELIBERATELY EXCLUDED, do not add:
 *  - every rupee figure (the ~Rs40cr headline and its sub-figures) and the
 *    Rs3,000 crore book size — docs/krim-content.md:312 forbids porting them
 *  - NPA formation -17% and roll rate 32% -> 26.5% — canon's most-derived
 *    figures, carrying a live claim-integrity note and a p10 fallback
 *  - the eNACH and first-EMI mandate pair — India-only rails
 *  - 28% -> 41% leads-to-applications — the growth lever, which canon
 *    excludes from its own headline total
 *
 * NO `was` LABEL RAIL. ProofBand's baseline rail ("was 2-4 days" stacked
 * above the figure) is that component's one signature grammar; borrowing it
 * is exactly what would make this band read as a reskin of the homepage. The
 * prior state is carried inside the clause instead, which keeps the
 * information and loses the borrowed furniture.
 *
 * Budgets: area <= 18 chars · value <= 10 chars, always one line ·
 * line <= 72 chars, and all four clauses within +/-12 chars so the set reads
 * evenly. Values are tabular and left-aligned on one shared rule.
 */
export type Figure = {
  area: string
  /** Rendered large, serif, mint — the page's only mint numerals. Never at
   *  `display-figure` and never in `text-grad-figure`: that pairing is the
   *  homepage band's material. */
  value: string
  /** One plain clause saying what the figure is OF, carrying its own prior
   *  state where canon publishes one. */
  line: string
}

export const FIGURES: readonly Figure[] = [
  {
    area: 'Underwriting',
    value: 'Same day',
    line: 'sanction to disbursal on an unsecured file, from three to six days',
  },
  {
    area: 'Collections reach',
    value: '95%',
    line: 'of accounts 1–90 days past due reached three or more times, compliantly, from 58%',
  },
  {
    area: 'Contact quality',
    value: '65%',
    line: 'right-party contact rate, up from 54%',
  },
  {
    area: 'Operating cost',
    value: '−45%',
    line: 'to serve the live book, with the same team carrying more of it',
  },
]

/** Carried ONCE on the page. Not repeated per archetype, per scene or per
 *  figure: HOUSE-STYLE §10 bans stacked disclaimers, and the owner removed
 *  even the "Modelled" rail from the homepage figure band on 2026-11-25. Do
 *  not out-disclaim the homepage.
 *
 *  The SUBJECT and the SCALE ANCHOR are both load-bearing and were both
 *  missing until 2026-12-16. Canon's modelled institution is "a mid-sized
 *  NBFC — Rs3,000 crore book, 100,000 active loans" (krim-content.md:528).
 *  The page had reduced that to "a mid-sized lender", which left it
 *  instructing the reader to scale on live account count without ever giving
 *  the modelled count: a scaling rule is unusable without its anchor. The
 *  rupee book size stays out (line 312 forbids porting it); the account count
 *  is currency-neutral and comes back in. */
export const IMPACT_FRAME =
  'Modelled on a mid-sized non-bank lender with around 100,000 live accounts, at full deployment, and scaled on live account count rather than book size. In a 30-day proof of value, every figure is **measured against your own baseline**.'
