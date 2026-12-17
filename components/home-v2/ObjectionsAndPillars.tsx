/**
 * ObjectionsAndPillars — §6, the live challenge section and the live trust
 * pillars, trimmed and merged into one.
 *
 * The owner wanted the challenge "trimmed right down" and kept "further down
 * the homepage", and the pillars "trimmed right down, simpler and easy to
 * digest". Merging them is what makes the placement work: this far down the
 * page the three failures are no longer a problem statement, they are the
 * objections a reader is forming — and each maps onto an answer the page has
 * already made. The four pillars are that answer, so they read as earned.
 *
 * The pillars lose their tab interaction. Four tabs plus a detail panel is two
 * glass devices for one idea, and it showed one pillar at a time, which is the
 * opposite of easy to digest. Static keeps every point visible, and the shell
 * below strengthens that: every line is in the server HTML.
 *
 * ────────────────────────────────────────────────────────────────────────────
 * REBUILT 2026-12-16, on the owner's note: "an issue with alignment and
 * overall appearance". Both halves of that were real and they had one cause.
 *
 * THE ALIGNMENT HALF — there were TWO grids on one screen. Three objection
 * columns sat directly on four pillar cards, sharing only their outer edges:
 * measured at 1440, objection columns began at 160/547/933 against cards at
 * 160/444/728/1012, and at 1024 the nearest pair missed by 88px. A near-miss
 * is worse than either alignment or a deliberate offset, because the eye keeps
 * trying to resolve it. Worse, the objection item (a 3px rule over a serif
 * line) WAS the pillar card's own internal grammar with the glass taken off,
 * so the reader met the same object twice in one screen, once dressed and once
 * undressed. The fix is not to re-align the two grids. It is to delete one:
 * the objections are now a single hairline-divided band, and the pillars are a
 * single shell, so there is exactly ONE grid in the section.
 *
 * THE APPEARANCE HALF — three things. (a) Four cards abreast could not carry
 * this copy: 8 of 12 bullets wrapped at 1440 and 11 of 12 at 1024, "role-based"
 * and "co-worker" both hyphen-broke mid-word, and the line counts ran 6/6/7/5
 * at 1024, so Controllable showed two lines of trapped space above its own
 * bottom border (HOUSE-STYLE §14). Two columns inside one shell gives ~526px
 * and makes all of it moot — and because .fig-cell draws its hairlines on top
 * and left only, a short cell's trailing space has no edge to rag against.
 * (b) The section painted 20 ornamental mint marks (4 rules + 16 ticks) and
 * carried ZERO inline highlights across 15 lines of copy (§11), which is
 * backwards: mint means validated, and spending it on decoration devalues the
 * word. (c) There was no signature at all — it was two lists stacked.
 *
 * THE RESOLVED MINT BUDGET, after three passes. One `hue-bar` per cell as the
 * card's structural accent (§4), one mint word per cell ON LINE 1, and one
 * gradient rule. ZERO marks on list items — see components/lenders/
 * LendersBody.tsx:76-81 for the same call made for the same reason: a coloured
 * tick repeated down a list makes the accent mean "list item" rather than
 * anything about the argument, so divide the rows by space, not by marks. Four
 * identical bars is the point, not a regression to the 4 rules + 16 ticks
 * above: the bar is the sanctioned card accent, the ticks were null elements
 * dimmer than the text they preceded.
 *
 * ONE HIGHLIGHT COLOUR, ONE HIGHLIGHT POSITION. The owner caught this on
 * 2026-12-16: two quadrants lit their key word `text-mint` and two lit it
 * `text-ink`, which reads as an accident rather than a system. All four are
 * mint now. The second half of that is less obvious and matters as much — the
 * mint word must sit on the SAME LINE in every cell, or four correctly
 * coloured words still scatter as a diagonal across the 2x2. Line 1, always.
 *
 * THE SIGNATURE is the colour turn, not a graphic. Gold-lit failures above,
 * mint-lit guarantees below, joined by one gold→mint hairline where the
 * stranded "The answer" eyebrow used to float in a 56px void. It is the house
 * grammar doing the section's actual argument (gold = exception, mint =
 * validated), it is static so it is reduced-motion-safe and cannot shift
 * layout, and it costs nothing. Deliberately NOT a bespoke device: §7 says
 * this page's signature budget is already spent on the harness film and the
 * flywheel, and a third device here would be slop.
 *
 * NO SECOND HEADLINE. A copy review asked for a display-1 over the answer
 * half to balance the challenge headline. Declined: two display-1s in one
 * section breaks §5's one-idea-per-screen and splits a single argument into
 * two. The answer half read thin because it had no signature and no colour,
 * which is what the turn fixes. It does get ONE line of body copy under the
 * rule, which is a different thing: a claim review found the answer half was
 * four adjectives with no sentence and no mechanism in it, and four -able
 * words are what any vendor prints. The line states the mechanism once,
 * scoped to what co-workers do. It is text-body-lg, not a headline, and it
 * must stay that way.
 *
 * PROVABLE LEADS. The 2x2's strongest slot is top-left, and it used to hold
 * Explainable — the one pillar a competitor can match, since CFPB Circular
 * 2022-03 obliges every lender to give specific reasons. Provable is the
 * category wedge (POSITIONING §3) and now takes the cell the eye lands on
 * first. The order also runs as a time sequence: before, during, after,
 * always. Never let Provable drift to "proven" as an outcome, or to
 * "provably fair" / "provably compliant" — the pillar claims a testable
 * property of the control, never a property of the lending.
 *
 * TWO CLAIM PRECISIONS, both of which also read better. "Sealed, never
 * edited" became "One ledger, append-only": the architecture doc describes
 * Krim-Ledger as append-only, write-once and TAMPER-EVIDENT, which means an
 * edit is detectable rather than impossible, and immutability is anchored by
 * the customer's own anchor. "Replayable, any moment" became "Replay any
 * decision": replay reconstructs a decision under its pinned policy and model
 * versions, and does not reconstruct the world or the counterfactual.
 *
 * THE CELL FOLLOWS THE HOUSE RAIL PATTERN, verbatim from components/lending/
 * LendingBody.tsx:429-435: `hue-bar` → mono `label-micro` eyebrow → serif
 * `display-3` → body. `display-3` on a pillar word is therefore NOT an
 * exception to the card-title ladder; it is the shipped pattern for a serif
 * title sitting on an accent rail inside glass. (`display-4` remains the rule
 * for a card title with no rail.) Do not override the token's line-height.
 *
 * The Before/During/After/Throughout eyebrows are the time axis the order
 * already ran on and the reader could not see — §3's "structure encodes
 * meaning", since this genuinely is a sequence. The fourth word is NOT
 * "Always": that is a quantifier wearing a time word's clothes, it asserts
 * over the axis instead of occupying a position on it, and it reads as the
 * uptime/availability promise the "New rules apply at once" fix below was
 * written to close. "Throughout" names the span containing the other three,
 * which is exactly what the lender's control is. Do not restore "Always". They also give the cell the missing tier
 * between a 40px serif word and 17px body.
 *
 * The list carries NO marker and NO flex wrapper. It had a `h-px w-3 bg-ink/25`
 * dash, which put a second left edge 21px inside the title's and was dimmer
 * than the `ink-2` text it preceded — quieter than the quietest thing in the
 * cell, which is a null element rather than restraint. One left edge now runs
 * bar → eyebrow → word → all three lines.
 *
 * Section keeps `well`; the Reveals must NOT take `ground` (§15 — copy is
 * already held once, never both).
 *
 * Claims fixed against the live copy: no validator count (an open owner
 * decision), no one-click pause or rollback and no per-co-worker authority
 * settings (not claimable), no "three-day audit answered in minutes" (not
 * measured), and the gate is scoped to the actions co-workers take.
 * "Rule changes, no downtime" became "New rules apply at once": canon says
 * Krim-Govern updates rules without restarting the runtime and existing Karta
 * inherit them immediately, which is the real claim — "no downtime" invites an
 * uptime/SLA reading we do not want.
 */

import { Fragment, type CSSProperties, type ReactNode } from 'react'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow } from '@/components/ui'

/** The failure word carries the gold. The sentence stays ink-2: these are the
 *  beliefs the reader arrived with, not statements the page is making. */
const OBJECTIONS = [
  { before: 'Hallucinations become ', lit: 'violations', after: '.' },
  { before: 'Decisions you ', lit: 'cannot explain', after: '.' },
  { before: 'Proof that ', lit: 'arrives too late', after: '.' },
] as const

/* "Trustworthy" became "Provable". It asserted a conclusion rather than naming
   a property anyone can test, it was the vaguest word on the card with the most
   concrete bullets, and morphologically it broke the -able set, which made the
   four read as accidental rather than designed. "Provable" is also Krim's own
   category wedge (POSITIONING §3, "own 'provable', not 'agentic'"). It echoes
   HarnessSection's "Provable on demand." in the very next section — that echo
   is knowing, and it is the point: owning a word means repeating it. */
/* The cell's accent. There is no .hue-panel ancestor here to set --rgb, so the
   bar carries it inline, exactly as components/lenders/LendersBody.tsx:266 does.
   --mint-rgb is themed (globals.css:196 dark / :283 light), so one value is
   correct on both grounds. */
const mint = { ['--rgb' as string]: 'var(--mint-rgb)' } as CSSProperties

const PILLARS: readonly {
  phase: string
  label: string
  points: readonly ReactNode[]
}[] = [
  {
    phase: 'Before',
    label: 'Provable',
    points: [
      <>
        <span className="text-mint">Proven</span> before it runs.
      </>,
      'No co-worker skips the gate.',
      'Edge cases reach a person.',
    ],
  },
  {
    phase: 'During',
    label: 'Explainable',
    points: [
      <>
        The reason, <span className="text-mint">in writing</span>.
      </>,
      'Readable by compliance.',
      'Captured as it happens.',
    ],
  },
  {
    phase: 'After',
    label: 'Auditable',
    points: [
      <>
        One <span className="text-mint">ledger</span>, append-only.
      </>,
      'Replay any decision.',
      'Action, rule, verdict, as it ran.',
    ],
  },
  {
    phase: 'Throughout',
    label: 'Controllable',
    points: [
      <>
        Approvals follow <span className="text-mint">roles</span>.
      </>,
      'Policy is versioned.',
      'New rules apply at once.',
    ],
  },
]

export default function ObjectionsAndPillars() {
  return (
    <Section id="answer" pad="tight" well>
      <Reveal>
        <div className="mx-auto max-w-[820px] text-center">
          <Eyebrow tone="gold">The challenge</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
            Why lending AI never gets out of pilot.
          </h2>
        </div>
      </Reveal>

      {/* ONE band, not three columns. The separator is .band-sep: a horizontal
          hairline while they stack, the impact grid's own luminous vertical
          hairline once they sit in a row. */}
      <Reveal delay={0.08}>
        <div className="mt-12 flex flex-col md:flex-row md:items-start">
          {OBJECTIONS.map((o, i) => (
            <Fragment key={o.lit}>
              {i > 0 && <span aria-hidden className="band-sep" />}
              <p className="flex-1 font-serif text-display-4 text-ink-2 md:text-center">
                {o.before}
                <span className="text-gold">{o.lit}</span>
                {o.after}
              </p>
            </Fragment>
          ))}
        </div>
      </Reveal>

      {/* The turn. This single rule replaced a stranded 13px "The answer"
          eyebrow sitting alone in a 56px void — it says the same thing
          structurally, in the page's own gradient-rule vocabulary, and it is
          the section's signature. */}
      <Reveal delay={0.12}>
        <div>
          <span
            aria-hidden
            className="mt-14 block h-px w-full bg-gradient-to-r from-gold/60 via-ink/20 to-mint/60"
          />

          <p className="mx-auto mt-8 max-w-[56ch] text-center font-sans text-body-lg text-ink-2">
            Every action a co-worker takes clears the gate first. The record keeps what it
            did, and why.
          </p>

          <div className="glass glass-peak glass-peak-static glass-peak-mint mt-10 overflow-hidden rounded-lg">
            <ul
              role="list"
              className="fig-grid fig-grid-2 grid grid-cols-1 md:auto-rows-fr md:grid-cols-2"
            >
              {PILLARS.map((p) => (
                <li key={p.label} className="fig-cell px-8 py-9 lg:px-10 lg:py-10">
                  <span aria-hidden className="hue-bar" style={mint} />
                  <p className="mt-5 font-mono text-label-micro uppercase text-ink-3">
                    {p.phase}
                  </p>
                  <h3 className="mt-3 font-serif text-display-3 text-ink">{p.label}</h3>
                  <ul role="list" className="mt-6 max-w-[34ch] space-y-4">
                    {p.points.map((pt, j) => (
                      <li key={j} className="font-sans text-body text-ink-2">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
