/**
 * ProofBand — six impact figures in lifecycle order, under one glass shell.
 *
 * Why it is built this way:
 *  · ONE SHELL, not six cards. Six cards is a dashboard; one object with faded
 *    internal hairlines (.fig-grid in globals.css, never `divide-x`, which
 *    reads as a spreadsheet) is a single statement. The grid runs 1 → 2 → 3
 *    columns, so the set is always a full rectangle: 6 / 3×2 / 2×3. Six is the
 *    right count precisely because it divides evenly at every breakpoint.
 *  · ONE TYPE REGISTER. Every value is a numeral at `display-figure`. An
 *    earlier build set two values as phrases ("Under 30 min", "2 in 3") one
 *    register down — measured in the render that was a 49px cap height beside
 *    a 72px one, two type systems sharing a column. The VALUE field is now a
 *    token list instead, so a phrase keeps its numerals at full size and sets
 *    only its connecting words small ("under 30 min", "2 in 3"). Baselines
 *    then align by construction and no fixed-height slot is needed to fake it.
 *  · THE BASELINE IS A FIELD, NOT A CLAUSE. Until 2026-12-02 every caption
 *    welded two facts with a comma — what the figure means AND the state it
 *    improved on ("of files clear policy with no manual touch, from 5 to 10%").
 *    Six captions carried five different baseline grammars (a range, a range,
 *    none, "down from", "up from", a bare number), so the reader had to work
 *    out which number was now and which was before, differently on each card —
 *    and Origination's "from 2 to 4 days" actively read backwards. `was` is now
 *    its own field on the label rail, one grammar for all six, which leaves the
 *    caption a single plain clause. Not every figure has a published prior
 *    state (Servicing has none in canon), and because the field lives on the
 *    rail an empty one costs no height: the bottom edge is unaffected.
 *  · Values are LEFT-ALIGNED on the same rule as the label above and the
 *    caption below. Centring values of different widths is what destroys
 *    optical rhythm; one hard vertical rule per column is what the eye locks
 *    onto.
 *  · THE CAPTION IS TOP-ANCHORED, a fixed `mt-5` under the figure. Every
 *    caption's FIRST line therefore sits on one baseline across a row, which
 *    is the alignment a reader actually sees. Do not bottom-anchor it
 *    (`mt-auto`): that was tried on 2026-12-02 and reverted on 2026-12-07
 *    because it aligned the LAST lines instead, so the one-line captions
 *    (Origination, Collections) dropped a full line below their two-line
 *    neighbours and read as broken. There is no bottom edge to protect —
 *    .fig-cell draws a hairline on its TOP and LEFT only, so a short caption's
 *    leftover space is invisible, while a dropped first line is not.
 *  · That also retires the old 44–58-character budget, which existed to pad
 *    short captions into a uniform block. Write the caption as short as it
 *    wants to be; do not pad it to a character count.
 *
 * Every figure traces to docs/krim-content.md · "Proof — impact", which models
 * them on a mid-sized NBFC at full deployment. Currency-free by design: this
 * renders at five regional URLs, and canon says to scale on LIVE ACCOUNT
 * COUNT, never per rupee of book — so no crore figure appears here.
 *
 * The owner removed the "Modelled" qualifier rail on 2026-11-25. Don't
 * reinstate it without asking: it is a deliberate call about tone, not an
 * oversight, and the `was` field on each label rail already frames every
 * figure as a change against a starting point rather than as an audited
 * result. That field now carries the whole of that job, so it is set a tier
 * up from the area label beside it (--text-2, not --text-3). Measured, that
 * step is real on DARK only — relative luminance 0.417 vs 0.241 — because the
 * two tiers are a hair apart on light (rgb 67,76,89 vs 73,82,97, ~1.08:1
 * between them). That is fine and not worth a light-theme override: on light
 * both tiers are near-black on near-white and already read at a glance; the
 * tier exists to rescue the field on dark, where --text-3 alone was dim.
 *
 * The Origination caption says KYC and nothing else. Canon gives Origination two
 * separate results: "5–10× document throughput per analyst" AND "KYC 2–4 days →
 * under 30 min". The time figure belongs to the KYC one only, so a caption that
 * reads "KYC and documents" silently promises a sub-30-minute document pipeline
 * that nothing supports. Likewise the Underwriting caption must keep "no manual
 * touch": without it, 60% reads as a pass rate and the reader infers that 40% of
 * files FAIL policy. The claim is straight-through processing.
 *
 * The Collections figure reads 32% → 26.5%. Canon attaches −17% to NPA
 * FORMATION, not to the roll rate, so it must not be relabelled as "17% lower
 * roll rate" (the arithmetic coincides, the metric does not). The level is the
 * more useful form anyway: a CRO can place his own book against it.
 *
 * Operating model shows ONE number. Canon reads "1.8× the volume with the same
 * team (7.7 → 4.2 staff per 1,000 live loans)", and the card used to render the
 * parenthesis too — three numbers in one cell, two of them bare, with a unit
 * ("staff per 1,000 loans") the reader had to attach to both. 1.8× at constant
 * headcount is the whole claim; 7.7 → 4.2 is the derivation behind it and
 * belongs in canon, not on the card. Don't reinstate it.
 *
 * Colour: the figures carry `text-grad-figure`, which is mint-dominant (cyan
 * sits at 150% of the gradient, so almost none of it lands inside the glyphs).
 * Mint appears NOWHERE else in the band. These figures are the cleared, validated outcome of the system, so
 * mint is the right word for them, on the condition that it is the only mint.
 *
 * Server component — no hooks, no 'use client'.
 */

import Reveal from '@/components/Reveal'

/** One piece of a value. `sm` drops to the unit size; `word` is a connecting
 *  word and takes side bearings so "under 30 min" breathes. */
type Tok = { t: string; sm?: boolean; word?: boolean }

type Figure = {
  area: string
  value: Tok[]
  /** The state this figure improved on. One grammar for all six: "was X".
   *  Omit it where canon publishes no prior state — an empty field costs no
   *  height, so the set still reads as a rectangle. */
  was?: string
  /** One plain clause: what the figure is OF. No baseline, no second clause,
   *  and no padding to a character count — the caption is bottom-anchored. */
  line: string
}

const FIGURES: Figure[] = [
  {
    area: 'Origination',
    value: [{ t: 'under', sm: true, word: true }, { t: '30' }, { t: 'min', sm: true, word: true }],
    was: 'was 2–4 days',
    line: 'to clear KYC on a new application',
  },
  {
    area: 'Underwriting',
    value: [{ t: '60' }, { t: '%', sm: true }],
    was: 'was 5–10%',
    line: 'of files clear every policy check with no manual touch',
  },
  {
    area: 'Servicing',
    value: [{ t: '2' }, { t: 'in', sm: true, word: true }, { t: '3' }],
    line: 'customer contacts resolved with no human touch',
  },
  {
    area: 'Collections',
    value: [{ t: '26.5' }, { t: '%', sm: true }],
    was: 'was 32%',
    line: 'of early-stage arrears roll forward',
  },
  {
    area: 'Compliance',
    value: [{ t: '100' }, { t: '%', sm: true }],
    was: 'was a 1% sample',
    line: 'of co-worker actions screened before they run',
  },
  {
    area: 'Operating model',
    value: [{ t: '1.8' }, { t: '×', sm: true }],
    line: 'the loan volume the same team can carry',
  },
]

function tokClass(tk: Tok, first: boolean) {
  if (!tk.sm) return undefined
  // Side bearings go BETWEEN tokens only. A leading word ("under 30 min") with a
  // left margin pushes its whole value off the column's left rule, which is the
  // one alignment this component depends on.
  if (tk.word) return `${first ? 'me' : 'mx'}-[0.18em] align-baseline text-[0.42em] font-normal`
  // The multiplication sign is an x-height glyph where % is full-height, so it
  // must be set LARGER than the percent sign to read at the same weight. Its
  // bearing stays near zero so "1.8×" reads as a figure, not as two words.
  if (tk.t === '×') return 'ml-[0.04em] align-middle text-[0.72em]'
  return 'align-baseline text-[0.46em]'
}

export default function ProofBand() {
  return (
    <Reveal>
      <div className="glass glass-peak glass-peak-static overflow-hidden rounded-lg">
        <div className="fig-grid grid grid-cols-1 sm:auto-rows-fr sm:grid-cols-2 lg:grid-cols-3">
          {FIGURES.map((f) => (
            <div key={f.area} className="fig-cell flex flex-col px-6 py-7 lg:px-8 lg:py-8">
              <div className="flex items-baseline justify-between gap-3 font-mono text-label-micro uppercase text-ink-3">
                <p className="whitespace-nowrap">{f.area}</p>
                {/* A tier up from the area label: the label is a category,
                    this is the figure's starting point, and it is the only
                    thing in the band framing the figure as a change. The step
                    reads on dark and is near-invisible on light — see the
                    docblock; both themes are legible either way. */}
                {f.was && <p className="whitespace-nowrap text-ink-2">{f.was}</p>}
              </div>
              <p className="mt-5 font-serif">
                <span className="text-grad-figure text-display-figure [font-variant-numeric:tabular-nums_lining-nums]">
                  {f.value.map((tk, i) => (
                    <span key={i} className={tokClass(tk, i === 0)}>
                      {tk.t}
                    </span>
                  ))}
                </span>
              </p>
              <p className="mt-5 max-w-[34ch] font-sans text-body leading-snug text-ink-2">
                {f.line}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}
