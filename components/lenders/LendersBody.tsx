/**
 * LendersBody — the /lenders page. The Lending column's third axis: what KIND
 * of institution is doing the lending. (/loan-products answers what is lent;
 * /solutions answers who operates it, by role.)
 *
 * THE THESIS, and why the page is shaped this way. Every lender runs the same
 * lifecycle; what differs is which stage carries the load. That is a
 * COMPARISON claim, and a comparison cannot live behind a toggle — a tab
 * picker would guarantee the reader never sees more than one archetype at a
 * time, which does not merely hide content, it deletes the argument and
 * leaves a catalogue. So §3 puts all six constraints in ONE object, and the
 * page ships with zero content behind interaction: no picker, no accordion,
 * no client island, and therefore no `sr-only` duplicate list to satisfy the
 * discovery floor (docs/geo-kit.md). Server component throughout. Do not
 * "optimise" this into a picker.
 *
 * COLOUR GRAMMAR (deliberate, and NOT the obvious build). The six archetypes
 * are NOT hue-keyed. Two reasons:
 *  1. Only four non-mint hues exist (--cyan/--gold/--azure/--ice), so six
 *     peers would force a visible repeat inside the page's signature object.
 *     /loan-products gets away with reusing ice because its families sit far
 *     apart down a long scroll; six rows in one shell do not.
 *  2. HOUSE-STYLE §2: a colour means something every time it appears. Six
 *     institution types are not six meanings — they are one meaning with six
 *     values. Colour maps to the ARGUMENT here, not to identity:
 *       cyan = the constraint as it stands today
 *       mint = what changes, and the gate
 *       gold = unused
 *     Archetype identity is typographic: the name in serif plus a mono index.
 * Net effect: every row renders the thesis in two colours for free.
 *
 * Contrast rule held throughout: colour goes on MARKS (rails, bars, ticks)
 * and on the large serif value (>=20px). Never on 11px mono — `label-micro`
 * at 0.18em tracking loses ~1.6x of its nominal contrast to antialiasing
 * (tailwind.config.ts), so `was` is text-ink-3 with a cyan tick beside it.
 *
 * ROWS, NOT CARDS, EVERYWHERE. Scenes are rows in a `divide-y` list, which
 * is why HOUSE-STYLE §14's equal-height tax does not apply: two-column rows
 * whose heights vary freely carry zero trapped space by construction, and
 * /loan-products is the reference. Eighteen scene cards would rag along the
 * bottom at every breakpoint; eighteen rows cannot. After the §5 rebuild the
 * page renders NO equal-height card grid at all, so §14 has nothing to bite
 * on: the only grid left is §6's four figure cells, whose clauses are
 * budgeted to within a few characters of each other.
 *
 * Do NOT reuse .fig-grid/.fig-cell for §3 or §5's four-up: their hairlines
 * are hardcoded nth-child rules welded to ProofBand's six-cell 1/2/3-column
 * rectangle, and would paint stray rules on any other count.
 *
 * Claim floor: see the docblock in ./archetypes.ts. In short — no number
 * appears in any archetype, every figure lives in §5's one band under the
 * modelled frame, and nothing on this page implies a customer.
 */

import Reveal from '@/components/Reveal'
import { Section, Eyebrow, CTA } from '@/components/ui'
import { ARCHETYPES, FIGURES, IMPACT_FRAME } from '@/components/lenders/archetypes'

const DEMO = '/contact'

/** archetypes.ts wraps one phrase per line in **...**; render it bright ink
 *  (HOUSE-STYLE §10: bright ink = emphasis). Same helper as
 *  LoanProductsBody's `emphasise`. */
function emphasise(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="text-ink">
        {part}
      </span>
    ) : (
      part
    )
  )
}

const cyan = { ['--rgb' as string]: 'var(--cyan-rgb)' } as React.CSSProperties
const mint = { ['--rgb' as string]: 'var(--mint-rgb)' } as React.CSSProperties
/* The band's own mark is the mint hue-bar, once per band. The scene list
   below it carries no mark at all: divide-y separates the scenes, and 18
   coloured ticks would make the accent mean "list item" rather than anything
   about the argument. */

/**
 * Light the phrase that carries a constraint's pressure, in cyan.
 *
 * The six ledger rows are only comparable if the reader can scan ONE field
 * down the column, so each constraint names its own load-bearing phrase in
 * `archetypes.ts` and this splits the sentence around it.
 *
 * Fails safe on purpose: if `lit` is empty, or stops matching because someone
 * edited the sentence and not the phrase, the constraint renders verbatim and
 * unhighlighted. A copy edit can therefore dim the emphasis, never corrupt or
 * drop the words.
 */
function litten(sentence: string, lit: string) {
  const at = lit ? sentence.indexOf(lit) : -1
  if (at === -1) return sentence
  return (
    <>
      {sentence.slice(0, at)}
      <span className="text-cyan">{lit}</span>
      {sentence.slice(at + lit.length)}
    </>
  )
}

export default function LendersBody() {
  return (
    <main className="relative z-10">
      {/* ════════════════════ 1 · Hero ════════════════════
          A headline plus ONE short line (HOUSE-STYLE §10, P0). The plain
          "what this page is" explainer belongs in §2, not here. */}
      <Section className="!pt-24 !pb-24 min-h-[85vh] flex items-center [&>div]:w-full">
        <div className="mx-auto max-w-[820px] text-center">
          <Reveal ground>
            <Eyebrow>For banks and non-bank lenders</Eyebrow>
            <h1 className="mt-5 font-serif text-display-hero text-ink">
              Built for the <span className="text-grad-carved">book you actually run</span>.
            </h1>
          </Reveal>
          <Reveal delay={0.12} ground>
            <p className="mx-auto mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
              A bank spends its hours proving what it did. A checkout lender spends them
              racing the customer.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <CTA href={DEMO}>Book a demo</CTA>
              <CTA href="/krimos" variant="secondary">
                See how KrimOS works
              </CTA>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ════════════════════ 2 · The constraint ledger — THE SIGNATURE ════════════════════
          Six constraints in one object, so the comparison is actually made.
          Also the page's 5-second self-identification moment: find your row,
          jump to your band. The rows are links, not toggles — nothing is
          hidden. The names here are <p>, NOT headings: the bands below own
          the h3s, and six duplicate headings would wreck the outline.

          DECLINED, deliberately: a lifecycle "spine" graphic with one tick
          lit per archetype to show which stage carries its load. It would
          look good and it was recommended, but it forces a single-stage
          assignment onto the one field that is this page's actual thesis, and
          two archetypes do not have one. A universal bank's constraint is
          defensibility ACROSS stages, not a stage; community lending's sits
          in servicing and collections at once. Lighting one tick anyway would
          invent precision the content does not have, and a 6x6 grid of lit
          marks reads as a dashboard of data nobody measured. The constraint
          column does the same job in words, honestly. Don't add the spine
          without content that genuinely assigns one stage per row. */}
      <Section>
        <Reveal ground>
          <div className="mx-auto max-w-[760px] text-center">
            <Eyebrow tone="cyan">Where the load sits</Eyebrow>
            <h2 className="mt-4 font-serif text-display-1 text-ink">
              Every lender is organised around one pressure.
            </h2>
            <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
              Sourcing, underwriting, disbursal, servicing, collections, closure. Every lender
              runs them. What changes is <span className="text-ink">where the hours go</span>.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="hue-panel mt-14" style={{ ...cyan, ['--wash' as string]: '0.14' } as React.CSSProperties}>
            <div className="hue-inner p-6 md:p-8 lg:p-10">
              <ul role="list" className="flex flex-col divide-y divide-soft">
                {ARCHETYPES.map((a, i) => (
                  <li key={a.key}>
                    <a
                      href={`#${a.key}`}
                      className="group -mx-4 grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-4 lg:gap-x-10 rounded-lg px-4 py-6 transition-colors duration-fast hover:bg-ink/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--focus)] lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)_auto]"
                    >
                      {/* Identity is the LABEL here, not the headline. It was
                          display-3 — the same size §4's h3 uses for the same
                          name — so the thing the reader already knows about
                          themselves shouted and the thing the page argues
                          whispered. display-4 inverts that. The index sits
                          INLINE with the name rather than above it, which is
                          what used to push this column 19px below its two
                          siblings on every row. */}
                      <p className="flex items-baseline gap-3">
                        <span className="font-mono text-label-micro uppercase text-ink-3">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {/* 0.08em is deliberate and deliberately local: mono-data
                            carries 0.02em, too tight for 14px uppercase, and
                            Eyebrow's 0.2em overflows the 243px label track at
                            375. Proposed as a `tracking-label` token in
                            design-tokens.md -- do NOT copy this value to another
                            file before it is one. (See the rounded-[14px] /
                            rounded-[20px] note in design-tokens.md: those
                            fossilised precisely because nobody wrote down why.) */}
                        <span className="font-mono text-mono-data uppercase tracking-label text-ink">{a.name}</span>
                      </p>

                      {/* The thesis, now the row's largest text, with the one
                          phrase carrying the pressure lit in cyan. Read down
                          the column, those six lit phrases ARE the comparison
                          this section claims to make. `lit` is content-owned
                          (archetypes.ts) and degrades to the plain sentence if
                          it ever stops matching. */}
                      <p className="col-span-2 font-serif text-display-3 text-ink lg:col-span-1">{litten(a.constraint, a.lit)}</p>

                      <span
                        aria-hidden
                        className="col-start-2 row-start-1 justify-self-end font-sans text-body text-ink-3 transition-transform duration-fast group-hover:translate-x-0.5 group-hover:text-cyan lg:col-start-auto lg:row-start-auto lg:self-center"
                      >
                        &rarr;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {/* the second half of the thesis, and the only mint in §3 */}
              <p className="mt-8 border-t border-soft pt-6 font-sans text-body text-ink-2">
                Different books, different pressure. KrimOS,{' '}
                <span className="text-mint">the operating system for lending</span>, runs under
                every one of them.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ════════════════════ 3 · The six bands ════════════════════
          /loan-products' family-panel skeleton. Plain .glass, not a
          hue-panel: §2 owns the page's colour. One Reveal per BAND, never
          per row.

          CUT HARD on 2026-12-16, and the shape matters more than the length.
          This section ran to 46% of the page's height against 8% for the
          argument it illustrates, so the reader met the quiet thesis first
          and then six bright slabs with 40px titles: the emphasis was
          inverted against the page's own signature. Three changes fixed it —
          three scenes per band became two, the h3 dropped from display-3 to
          display-4 so the bands stop out-shouting the ledger they hang off,
          and two whole fields went away. The per-band `deployment` line
          invented canon (see ./archetypes.ts) and the per-band `handoff`
          line turned out to be one rule paraphrased six times, so it is now
          stated once, in §4, where the things that never change live. */}
      <Section pad="air-top">
        <Reveal ground>
          <div className="mx-auto max-w-[760px] text-center">
            <Eyebrow>What changes on your book</Eyebrow>
            <h2 className="mt-4 font-serif text-display-1 text-ink">
              Where the hours come back.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col gap-5">
          {ARCHETYPES.map((a, i) => (
            <Reveal key={a.key}>
              <section id={a.key} className="glass scroll-mt-24 rounded-lg">
                <div className="grid gap-8 p-8 md:p-10 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)] lg:items-baseline lg:gap-12 lg:p-12">
                  {/* identity column */}
                  <div>
                    <span aria-hidden className="hue-bar" style={mint} />
                    {/* the ledger's own index, repeated: the rows up in §3
                        are anchor links into these bands, and without a
                        matching marker the reader cannot tell they landed
                        on the row they clicked. */}
                    <h3 className="mt-5 flex items-baseline gap-3 font-serif text-display-2 text-ink">
                      <span className="font-mono text-label-micro uppercase text-ink-3">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {a.name}
                    </h3>
                    {/* was {a.constraint}, which §3 already renders in full a
                        thousand pixels above — the band carries the definition
                        instead, so neither field is stated twice on the page. */}
                    <p className="mt-3 font-sans text-body text-ink-2">{emphasise(a.definition)}</p>
                  </div>

                  <div>
                    <ul role="list" className="flex flex-col divide-y divide-soft">
                      {a.scenes.map((s) => (
                        <li key={s.title} className="py-5 first:pt-0">
                          <h4 className="font-serif text-display-4 text-ink">{s.title}</h4>
                          <p className="mt-2 font-sans text-body text-ink-2">
                            {emphasise(s.body)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ════════════════════ 4 · One runtime under all of them ════════════════════
          Without this the page is a list of outcomes with no engine behind it.

          REBUILT 2026-12-07. This section was two GlassCards plus a mint
          hue-panel, which was components/loan-products/LoanProductsBody.tsx
          §3 almost line for line: same gap-5 lg:grid-cols-2, same h-[3px]
          w-12 bg-cyan/70 bars, same lg:col-span-2 mint panel, same
          Eyebrow tone="mint">The gate, and a heading three words off the
          sibling's. Those two pages sit in one nav panel and get read
          back to back, so that was one template shipped twice.

          It now reuses THIS page's own shell — the §3 ledger: a hue-panel
          with a mono column head over a divide-y list of rows. Used twice on
          one page, deliberately, the shell stops being a one-off table and
          becomes the page's grammar, which is a stronger signature than the
          graphic I declined in §3. Mint, because the gate is what the rows
          build to, and mint means the same thing here as everywhere. */}
      <Section pad="tight-top">
        <Reveal ground>
          <div className="mx-auto max-w-[760px] text-center">
            <Eyebrow>The part that never changes</Eyebrow>
            <h2 className="mt-4 font-serif text-display-1 text-ink">
              Nobody gets a bespoke build.
            </h2>
          </div>
        </Reveal>

        <Reveal>
          <div
            className="hue-panel mt-14"
            style={{ ['--rgb' as string]: 'var(--mint-rgb)', ['--wash' as string]: '0.13' } as React.CSSProperties}
          >
            <div className="hue-inner p-6 md:p-8 lg:p-10">
              <ul role="list" className="flex flex-col divide-y divide-soft">
                {[
                  {
                    label: 'One library',
                    title: 'Co-workers composed from primitives',
                    body: (
                      <>
                        Karta co-workers are built from <span className="text-ink">Kriya</span>, a
                        library of validated, credit-native primitives. A workflow for a dealer
                        counter and one for a mortgage desk are the same parts arranged
                        differently.
                      </>
                    ),
                  },
                  {
                    label: 'Your dial',
                    title: 'Autonomy you set, per segment',
                    body: (
                      <>
                        Acts alone, Proposes or Reserved, chosen{' '}
                        <span className="text-ink">per workflow and per risk band</span>. A
                        field-officer journey and an inbound payment query need not run at the same
                        confidence.
                      </>
                    ),
                  },
                  {
                    label: 'The gate',
                    title: 'One gate under every one of them',
                    body: (
                      <>
                        Every action a co-worker takes clears{' '}
                        <span className="text-mint">Krim-Ny&#257;ya</span>, the same validation
                        gate, before it runs. A rejected action lands in an exception queue with
                        the rule that blocked it and the reasoning attached, so the answer to
                        &ldquo;why did it do that&rdquo; exists{' '}
                        <span className="text-ink">before anyone asks</span>.
                      </>
                    ),
                  },
                  {
                    label: 'Your call',
                    title: 'Credit approval stays yours',
                    body: (
                      <>
                        Karta co-workers segment, sequence and propose the next action.{' '}
                        <span className="text-ink">Credit approval and pricing stay with you</span>{' '}
                        today, and the safe AI underwriter Krim is building will clear this same
                        gate before it ever decides.
                      </>
                    ),
                  },
                  {
                    label: 'Your perimeter',
                    title: 'It runs where your data already lives',
                    body: (
                      <>
                        Sovereign on-prem, hybrid or managed. Customer data, model weights,
                        orchestration and telemetry stay{' '}
                        <span className="text-ink">inside your perimeter</span>, with no foreign
                        API in the loop.
                      </>
                    ),
                  },
                  {
                    label: 'What compounds',
                    title: 'Every outcome goes back into the model',
                    body: (
                      <>
                        Each validated action and what it produced is recorded, and{' '}
                        <span className="text-ink">Kovida</span>, the world lending model, sharpens
                        from it. Validated before it acts, smarter after it acts.
                      </>
                    ),
                  },
                ].map((r) => (
                  <li
                    key={r.label}
                    className="grid items-start gap-x-8 gap-y-3 py-6 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)]"
                  >
                    <div>
                      <p className="font-mono text-label-micro uppercase text-ink-3">{r.label}</p>
                      <h3 className="mt-2 font-serif text-display-4 text-ink">{r.title}</h3>
                    </div>
                    <p className="font-sans text-body text-ink-2">{r.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ════════════════════ 5 · The one modelled book ════════════════════
          EVERY NUMBER ON THIS PAGE LIVES HERE, and it sits AFTER §4 on
          purpose. A full section between the archetype panels and the figures
          is a structural guarantee against re-attribution: a reader scrolling
          cannot bind a figure to an institution type when the mechanism
          section separates them. That does the job no caption can.

          The frame is the band's SUBJECT, not its apology. The homepage,
          /lending and /solutions all bury "modelled on a mid-sized lender" in
          a grey 13px caption. Here it is the eyebrow, the h2 and the body
          copy, because on this page the frame IS the content: it is precisely
          why the figures cannot be sorted into six institution buckets. Never
          restate it as a caption underneath; that would undo the move.

          Four figures, and they are the only canon metrics not already
          rendered on the homepage, /lending or /solutions (verified
          2026-12-07 — see ./archetypes.ts). Four divides evenly at every
          breakpoint (4 / 2x2 / 2x2), so no orphan cell. Hairlines come from a
          gap-px bg-soft grid, NOT .fig-grid/.fig-cell, whose nth-child rules
          are welded to ProofBand's six-cell rectangle. No `was` rail and no
          display-figure/text-grad-figure: both are the homepage's own
          material. */}
      <Section pad="air-top" well>
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <Eyebrow tone="mint">One modelled book</Eyebrow>
            <h2 className="mt-4 font-serif text-display-1 text-ink">
              What moves when the runtime takes the load.
            </h2>
            <p className="mx-auto mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
              {emphasise(IMPACT_FRAME)}
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg bg-soft ring-1 ring-soft sm:grid-cols-2 lg:grid-cols-4">
            {FIGURES.map((f) => (
              <div
                key={f.area}
                className="flex flex-col bg-[color:rgb(var(--pane-rgb)/0.84)] px-6 py-7 lg:px-7"
              >
                <p className="font-mono text-label-micro uppercase text-ink-3">{f.area}</p>
                <p className="mt-5 whitespace-nowrap font-serif text-display-3 text-mint [font-variant-numeric:tabular-nums_lining-nums]">
                  {f.value}
                </p>
                {/* Top-anchored at a fixed mt, never mt-auto: ProofBand
                    bottom-anchored on 2026-12-02 and reverted it on
                    2026-12-07 because it aligns last lines instead of first
                    baselines, so a short clause drops a line below its
                    neighbours and reads as broken. */}
                <p className="mt-4 font-sans text-caption leading-snug text-ink-2">{f.line}</p>
              </div>
            ))}
          </div>
        </Reveal>

      </Section>

      {/* ════════════════════ 6 · Close ════════════════════
          Deliberately NOT a third "start with what costs you most": /lending
          and /loan-products already close on that line, and a third would
          make the column read as one page cut into three. */}
      <Section pad="tight-top">
        <Reveal>
          <div className="glass mx-auto max-w-[760px] p-10 text-center md:p-14">
            <h2 className="font-serif text-display-3 leading-tight text-ink">
              See it run on your own book.
            </h2>
            <p className="mx-auto mt-5 max-w-[54ch] font-sans text-body-lg text-ink-2">
              A <span className="text-mint">30-day proof of value</span> measures every movement
              above against your own baseline, on your own data, with autonomy set wherever
              you want it.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <CTA href={DEMO}>Book a demo</CTA>
              <CTA href="/lending" variant="secondary">
                How lending runs on KrimOS
              </CTA>
            </div>

            {/* The Lending column's other two axes. This page answers what
                KIND of institution lends; without these a reader has no way
                to find the other two cuts of the same material. */}
            <p className="mt-9 border-t border-soft pt-7 font-sans text-body text-ink-2">
              What gets lent sits on{' '}
              <a href="/loan-products" className="text-mint underline-offset-4 hover:underline">
                Loan Products
              </a>
              . Who runs it, desk by desk, sits on{' '}
              <a href="/solutions" className="text-mint underline-offset-4 hover:underline">
                Solutions
              </a>
              .
            </p>
          </div>
        </Reveal>
      </Section>
    </main>
  )
}
