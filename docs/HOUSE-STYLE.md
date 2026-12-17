# Krim — House Style (the design anchor)

**The homepage is the design & thematic anchor for the whole site.** This document captures its DESIGN DNA — the visual language, components, motion, graphics and copy bar — so every page looks and feels like one professional team built it.

> **It governs HOW a page looks and feels — NOT what sections it has or their order.** Each page is free to choose the structure, sections and signature idea that best do *that page's* job. This is the *style* it does that job in. Do not clone the homepage's section sequence onto other pages; do clone its craft, restraint and feel.

---

## 0 · The bar — simple, content-first, like the homepage
- **Simplicity wins. Do not over-engineer.** A page earns its keep with clear thinking and strong writing, not contraptions. The reference for "how much is enough" is the homepage: calm glass cards carrying confident type, a real image or two, generous space. If a section needs a gadget to be interesting, the writing isn't doing its job — fix the writing.
- **Design each page with judgment — there is no fixed section formula.** Think about what *this* page needs to land, then structure it well. A clear, standard rhythm usually serves: set up the problem, show what KrimOS does and where it fits, make the impact land, invite the next step — but adapt the order, depth and emphasis to the page. The goal is a thoughtfully-laid-out, well-written page, not a skeleton filled in. Borrow the homepage's calm and clarity; don't clone any running order.
- **Match the homepage's craft exactly** — its glass (`glass lume` cards with the small accent bar; `GlassCard` callouts; real images framed in glass), its type scale, its restraint. `app/page.tsx` is the literal pattern to emulate, not just admire.

## 1 · Canvas & atmosphere
- **Two canvases, one design (added 2026-10-01).** Dark is the primary ground:
  `#09090C` page / `#04060C` deepest. Light is `#F2F5F9` page / `#FFFFFF` card, reached
  by the header toggle. The light theme is **not** an inversion: it is built on
  **contrast-ratio parity** — each ink tier is chosen to sit at the same ratio its dark
  counterpart holds, so the hierarchy is identical in both. Accents deepen but keep their
  grammar (mint `#0A6B4E`, cyan `#0E7295`, gold `#8A6718`); the dark accents are unusable
  on paper (`#00FFB2` is 1.2:1 on white). The one exception is the **primary action**,
  which keeps the brand fill `#00FFB2` in both themes — a filled button only needs its
  label to clear its own fill — with a `#0A9B72` ring for the 3:1 boundary.
  On light, **depth comes from a shadow ladder, never a glow**, and glass models itself
  with an ink ramp rather than a white sheen. Graphics built from light emission are
  framed as deliberate dark stages (`.krim-stage`). Full spec and the measured ratios:
  `docs/LIGHT-THEME-PLAN.md` §§3–4; the token mechanics are in `app/globals.css`.
- **The orb is the brand's living ground.** A faint, centred, slowly-drifting WaveOrb sits behind every page (`OrbBackdrop`, ~0.18–0.34 opacity). It is the *only* ambient graphic and must never compete with content. A radial well + soft vignette keep text legible over it.

## 2 · Colour grammar (load-bearing, never decorative)
- **cyan `#39D6FF`** = thinking / proposed / in-progress
- **mint `#00FFB2`** = validated / cleared / the brand / primary CTAs
- **gold `#C8A14A`** = amber / exception / boundary — used sparingly
- Otherwise near-monochrome: `ink #F6F6F4` / `ink-2 #A9ADB6` / `ink-3 #828791` on the dark ground. A colour means something every time it appears.

## 3 · Type
- **Display — Newsreader (serif):** large, confident, tracking ~`-0.02em`. The voice of the page.
- **Body — Inter:** generous, calm, `ink-2`.
- **Labels / eyebrows / data — IBM Plex Mono:** uppercase, wide-tracked, `ink-3`, small.
- Scale lives in the Tailwind tokens (`text-display-hero/display-1/display-2/body-lg/body/eyebrow/caption`). Lead each section with one confident serif line.
- **Headlines AND eyebrows sell or evoke — they never label, instruct, or inventory.** A headline earns attention and carries one idea; an eyebrow orients with character, never reduces. Three banned archetypes, all real failures we have shipped and had to rip out:
  - **Meta-label** — describes the section instead of saying something: *"Named for what each one does."*, *"The parts"*, *"The named pieces."*
  - **UI instruction** — an imperative that belongs on a button, not a headline: *"Open the part you came for."*, *"Choose your path."*, *"Click to explore."*
  - **Parts-bin inventory / number-led** — reduces one system to a counted catalogue: *"Five parts"*, *"Eight modules make the guarantees hold"*, *"Three things that change everything."* **Leading a heading with a count is banned even when the count is accurate** — the number is almost never the interesting thing; if it were removed, the line should still carry the idea. Sell the whole; never make the buyer feel they're reading a parts list. (The validator count "33 validators" as a *factual* phrase inside body copy is fine — that's proof, not a headline hook.)
  The test: read it aloud. If it could sit on a filing-cabinet drawer or in a tooltip, rewrite it.

## 4 · Glass (the signature surface)
- `.glass` — the showcase surface for cards that carry key information: real backdrop-blur, a hairline light border, a faint top-edge highlight, a soft lift. `.glass-quiet` for secondary; `.glass-cyan` / `.glass-mint` for accent; `.lume` for interactive hover lift.
- Glass is for content floating above the system — never wallpaper. Prefer **one mint-accent card per view** — but a section may carry the highlight **more than once when it genuinely earns engagement** (a livelier section, a deliberate rhythm of cues). The test is "is each use load-bearing?", not a hard count. Never rainbow; never decorative.
- **Cards are crafted objects, not boxes.** A small, clear hierarchy (mono eyebrow/label → serif title → calm body), the 3px accent bar, generous padding, a luminous `.lume` hover. Beautiful and stylish — never bland, never busy, never ugly. If a card looks like a plain bordered rectangle, it isn't finished.

## 5 · Layout & rhythm
- Container `max-w-site` (1200px); vertical rhythm via `Section` (`var(--section-y)`); hairline dividers between sections.
- Generous whitespace; **one idea per screen**; intentional asymmetry where it helps.
- Reuse the shared primitives — `Section · Eyebrow · GlassCard · Stat · CTA · Reveal` — don't reinvent them per page. New shared components are fine when genuinely reusable; one-off page chrome is not.

## 6 · Motion budget (read this twice)
- Motion is purposeful or it is absent. **Per page: at most one or two earned "signature" moments**, and only where motion explains something words/static can't. Everything else is subtle scroll reveals (fade + small rise, once) and luminous hovers.
- The homepage hero's arrival choreography — the orb resolving, the animated mark, and the one **deliberate line-by-line type-in of the hero copy** — is the site's signature motion and is sanctioned. (The "no typewriters" ban below means: don't sprinkle typewriter effects on body copy elsewhere — it does not forbid the hero's one arrival beat.) Interior pages inherit the calm resting orb; they don't each invent a new spectacle.
- Always GPU-only (opacity/transform/colour); reduced-motion settles to the meaningful end state instantly; 60fps; zero CLS.
- **Banned:** a signature device in every section, spinning loaders, springy overshoot, gratuitous count-ups, auto-carousels, **typewriter effects on ordinary body/section copy** (the hero arrival is the one sanctioned exception), gradient-shifting buttons, motion for motion's sake.

## 7 · Graphics policy (real images, or one earned signature — never slop, never a gadget per section)
- The aesthetic is carried by **orb + glass + type + colour grammar**. Most content graphics should be **real, high-quality images** (dropped into `public/images/<category>/`, used via `next/image` in glass-framed slots like the homepage's) — or a clean glass + type section.
- **A bespoke inline SVG / canvas visual IS allowed — as a rare, earned *signature* — when it clears every bar:** (1) genuinely beautiful and unmistakably on-brand (orb / glass / colour-grammar family); (2) **performant** — transform/opacity only, GPU, reduced-motion-safe, no CLS, lightweight; (3) it **earns its place** — it makes one important idea land better than type alone (e.g. the validation gate, the world-model flywheel, the KrimOS layers); (4) **at most one, occasionally two, signature visuals per page — never one per section.** The homepage flywheel and platform-layers visuals are the reference for "earned."
- **Still banned: AI-slop and over-engineering.** A contraption in every section, fake dashboards / dials / gauges / scatter-fields as decoration, or any homemade graphic that's *worse* than clean glass + type — **P0.** The test moved from "is there any custom SVG?" to **"is this a beautiful, purposeful, performant signature — or clutter?"** When in doubt, a clean glass + type section beats a mediocre device.
- The barely-there **decorative motif** (~0.09 opacity, texture-not-information — like the 56px door motifs) is always fine and does not count against the signature budget.
- If a great image doesn't exist for a slot yet, ship the **clean glass + type** version — never a placeholder device. (A single labelled empty image slot, like the homepage flywheel, is acceptable while a real asset is being made.)

## 8 · Accessibility floor (non-negotiable)
AA contrast on all text · visible `:focus-visible` · logical heading order (one `<h1>` per page) · descriptive `alt` (or `alt=""` for decorative) · no layout shift · keyboard-operable interactives · `prefers-reduced-motion` honoured.

## 9 · Discovery floor (GEO/SEO)
- **Answer-first:** each page opens with a self-contained, quotable claim.
- **All substantive copy in the server-rendered HTML** — never hide facts behind interaction-only rendering.
- Per page: unique `<title>` + meta description, canonical, BreadcrumbList JSON-LD, an OG/share-image slot. Entity names exactly per `geo-kit.md`.

## 10 · Voice & copy
- Confident, precise, quietly literary — sells the outcome and stays credible to a regulator. **Full creative licence within the facts** (`krim-content.md`). No filler, no hype-clichés ("revolutionary", "unlock", "leverage", "seamless"), and none of the three banned headline/eyebrow archetypes in §3 (label, instruction, inventory). Read every line aloud; the test for any headline or eyebrow is "would a CMO ship this?" — if it doesn't earn its place, rewrite or cut it.
- **Concise above all — then highlight what matters.** Say it in the fewest words that still build trust: share enough detail to be credible and clear, never exhaustive — cut every word that doesn't earn its place. Then use the colour grammar to **highlight the load-bearing words inline** (mint = validated / proof / the brand · cyan = thinking / proposed · bright `ink` = emphasis) — a few tasteful touches per section so the key points land at a glance. Never rainbow. The aim: clear, concise, beautiful, with the right words lit.
- **Don't over-disclaim.** Internal caveats — what's shipped vs. in research, what we can or can't claim — shape *what* we write; they are not *voiced* as anxious hedges. State the thing with confidence; where something is still being built, a single light "an active area of research" touch is enough. Never stack disclaimers ("this is not a claim / not finished / not proven"), and never explain to the reader why you're being careful. What the user shares internally ≠ how we speak externally — convey the information, discreetly.
- **Sound like a person wrote it, not a model.** The tone is right; this is only about avoiding the obvious AI tells. Mainly two: the **em-dash used as a default connector** (a good writer uses one occasionally; the tell is leaning on it constantly, or the same `— x —` move down a card set) and the **"X, not Y" cliché** ("co-workers, not chatbots"). Keep them rare and write plainly. Don't overcorrect into quirky tics to *look* human.
- **Heroes are punchy (P0 if violated).** A hero is a headline plus **one short line** (≤2 lines, ~one sentence) — never a paragraph. The explanation belongs in the sections below, as glass cards that **reveal on scroll, one idea per card**. If the hero needs a second sentence to make sense, the page's *structure* is wrong, not its hero. Push depth down; keep the first screen a clean, confident claim with room to breathe.

---

## How this is used
- It is the **rubric the `design-critic` grades against**, alongside the live homepage as the reference standard. `content-critic` grades copy against this voice + `krim-content.md` + the page's brief.
- **Style is governed here; structure is decided per page.** A page brief names that page's job, audience, the facts it must carry, and its one signature idea — then it's built in this style, through the critic gate, until it ships.

---

## 11 · The quality bar, language & self-QA (P0 — read before shipping any page)

These are hard rules added after repeated, avoidable misses. The agent is expected to **find and fix these without being told.**

### Design must be engaging — bland is a defect
- **A wall of equal-weight text is not finished.** Every content section must be *browsable in seconds*: the eye should catch the key points first. Achieve this with type scale, the colour grammar, deliberate layout, and whitespace — not density.
- **Always choose the strongest layout option**, not the first that works. A flat 3×N grid of look-alike cards is usually the lazy choice — vary emphasis, size a hero element, lead with one strong idea. If a section is "dull / bland / dense," it has failed the bar.
- **Card sets MUST align perfectly.** Identical heights, identical divider and button positions, identical internal rhythm across every card in a group — at every breakpoint. Misaligned cards are a P0 defect; verify by eye (and by measuring) before shipping.
  - **The specific trap (owner-caught, so treat it as a hard rule): every card in a cluster TOP-ALIGNS its content so all headings share one top baseline.** Do NOT vertically-centre cards in a cluster — `justify-center` (or `place-content-center`/`items-center`) on equal-height cards (`auto-rows-fr`/`items-stretch`/`h-full`) floats the content of longer-bodied cards to a different height, so its heading drifts out of line with its neighbours. Use `justify-start` (no `justify-center`) and let the extra height fall to the card's bottom. One cluster = one alignment rule for every card in it; never mix a centred card in among top-aligned siblings. Centring is only safe when every card's content is guaranteed the same height (e.g. a single uniform line), and even then top-align is safer.

### Language — normal, concise, exciting
- **Speak like a smart human, fast.** Make the reader understand what a thing is and *why it's exciting* in one or two plain sentences. Then stop.
- **Do NOT mechanically spell out "what each part does" in dense, parallel list-prose.** That reads like a spec sheet. Lead with the point; cut the scaffolding. Never overly complex, dense, or repetitive.
- **Read like a person wrote it, not a model.** The tone is already right; this is only about removing the obvious AI tells. Mainly two: the **em-dash used as a default connector** (fine occasionally; the tell is using it constantly, or the same `— x —` move in every card) and the **"X, not Y" cliché** ("software co-workers, not chatbots"). Keep both rare, vary your sentence rhythm, read it aloud. Don't overcorrect into tics or em-dash-avoidance contortions to *look* human; that reads as machine-made too. **Concrete bar (this kept getting missed):** across one page's rendered copy, the em-dash is the exception, not the rhythm — aim for at most one or two on the whole page, and only where it is genuinely the strongest punctuation. Everywhere else use a comma, a colon, a full stop, or a light rewrite. A paragraph or card set where `—` is the recurring connector has failed. (Title-bar separators in `<title>`/metadata and code comments don't count.)
- **Highlight the load-bearing words in every section** with the colour grammar (mint = validated/proof/brand · cyan = thinking/proposed · bright `ink` = emphasis). A content section with *zero* inline highlights is almost always under-styled. Aim for a few tasteful, deliberate highlights per section — enough that the key points land at a glance. Never rainbow, never every other word.

### Naming — be straightforward
- Pick one clear name for a thing and use it consistently across breadcrumb, page title, nav, hero and body (e.g. the customer seat is "Kira" everywhere — one name per thing, never two). No drift, no ambiguity.

### Mandatory self-QA before declaring anything done
Render every changed view at desktop width (and check mobile) and confirm, fixing anything that fails **without waiting to be told**:
1. **Alignment** — every card set aligns; nothing clipped; dividers/buttons share a baseline.
2. **Engagement** — no bland/dense section; key points highlighted; layout earns attention.
3. **Language** — concise, plain, exciting; no spec-sheet enumeration; reads like a person wrote it (obvious AI tells like em-dash overuse and the "X, not Y" cliché kept rare).
4. **Highlights** — colour used on the right words, tasteful, present.
5. **Naming + facts** — consistent names; claims true to `krim-content.md`.
6. **Brand** — "Krim" never "Krim AI"; logos/assets correct.
The reviewer's time is expensive — never ship work that an obvious self-review would have caught.

---

## 12 · Judgment over rote — and how images sit with text (added after over-rigid passes)

**These rules are guardrails, not a straitjacket.** Apply expert judgment and best design practice first; the rules exist to keep quality high, not to be followed blindly into a worse result. If a rule, applied literally, makes a page *worse* (blander, more generic, less clear), the rule is being misapplied — step back and design. Examples of past over-rigidity to avoid:
- Stripping deliberate signature graphics (orb, stacked-layers) under "anti-slop" — wrong; those are brand.
- Making the header/footer logo static "for calm" — the brand wants the **dynamic animated mark with the moving dots** in header and footer.
- Refusing images behind text on principle — see below.

**Images behind text — the expert rule.** A photographic/cinematic image *can* sit behind text, and it often looks premium — **but only when legibility is guaranteed**, never by default. Get it right one of these ways:
1. **Negative space:** place the text over a genuinely empty/quiet region of the image (sky, shadow, blur), not over busy detail.
2. **Faded enough:** drop the image back with a strong scrim (≈0.45–0.65 darken) so it reads as *texture*, and the type sits clearly on top.
3. **A real scrim behind the words:** a focused dark gradient *behind the text itself* (centre, not edges — a centre caption needs the centre darkened). An edge-only vignette does NOT help centred text.
A full-bleed image strip with bright detail directly under centred text is a defect — you must catch it yourself. `CinematicBand` now bakes in the fade + centre scrim; if a band still fights its caption, fade harder, move the text to negative space, or drop the caption and let the image be pure atmosphere.

**Consistency of alignment.** Section headlines should follow one deliberate pattern per page — don't mix centred and cramped-left headlines arbitrarily. A 2-column text+card section is fine, but its headline shouldn't read as "randomly shoved left" next to other full-width sections; if it does, centre it or make it full-width.

---

## 13 · Copy craft — name the true thing, then check it (from the copy-craft study)

Added after copy shipped that the user rightly called "dumb / weird / try-hard": cryptic card labels ("When it has to be right"), contorted headlines ("safe to run, and sharper for having run"; "the rules already inside them"), a strained metaphor ("a drawer of point tools"). This section is how we don't do that again.

**Voice.** Krim writes like a serious operator explaining a serious system: confident, concrete, plainspoken, quietly literary. Every line names a real thing Krim owns (runtime, gate, primitive, co-worker, outcome, channel, sign-off, ledger) and could be repeated to a CRO across a table without wincing. Craft is felt in rhythm and restraint, never performed — the proof is in the precision, not the flourish. Study how these brands do it: **Stripe** (name the category in plain nouns, then one clean clause), **Linear** (calm, compressed declaratives), **Vercel** (simple parallel cadence), **Palantir** (gravity through restraint), **Anthropic** (two true claims joined plainly).

**Do:**
- **Name the thing in the first few words.** A label or card descriptor is a *definition, not a riddle*: lead with what it IS, then one true clause of what it does.
- **Anchor to a concrete Krim noun.** Abstraction ("holds together", "point tools", "synergy") is where copy goes soft.
- **Lead with the idea; let numbers corroborate inside a sentence** — never open a headline or label with a count.
- **State the two real powers plainly** (validated before it runs; sharper from every outcome) — two facts joined by "and", not dressed in grammar games.
- **Use parallelism only when both halves stay simple and true** ("Validated before it acts. Sharper after."). Never bend grammar to chase a cadence.

**Banned failure modes (we shipped every one of these):**
- **Cryptic fill-in-the-blank labels** — the When/What/Who/Where (or For-X/For-Y) word game. A nav card must tell you where the link goes; a mood-line there is malpractice.
- **Grammar-contortion-for-cadence** — twisting syntax for rhythm ("sharper for having run", "rules already inside them"). The reader feels the strain before the meaning.
- **Forced antithesis / chiasmus** and the "X, not Y" cliché — symmetry that prizes the pose over clarity.
- **Strained metaphor** — an image the audience doesn't live in ("a drawer of point tools").
- **Meta-label headline** — describing the section instead of saying something ("Why it holds together", "The named pieces"). That's a drawer label, not a headline.
- **Number-led hook**, and **pattern-lock** (forcing every card into one rigid template — vary the rhythm; let each item's real character set its sentence).

**The language-and-sense check — run on every line AFTER drafting; this is the gate `content-critic` enforces:**
1. **Read it aloud.** If you pause, invert, or re-read to parse it, rewrite to the plain version.
2. **Deletion test.** Cut the line — does the reader lose a *fact*, or just a flourish? If only a flourish, it was decoration.
3. **First three words** name what the thing IS (not a mood, not a riddle).
4. **Filing-cabinet test.** Could it sit on a drawer label or tooltip ("What it can do")? Then it's a meta-label — say something instead.
5. **True + concrete.** It states a real Krim fact with a concrete noun; no invented capability, no abstraction filler.
6. **Strip the colour** highlight mentally — the sentence still reads clean and complete.
7. **Boardroom test.** Would a CRO repeat this line to their board without wincing? If it sounds like a word game, rewrite it as a fact.

---

## 14 · Card sets — equal heights need equal line counts (added 2026-11-25)

A grid of cards stretches every cell to the height of the tallest in its row. The
cell doesn't know it's over-tall; it just leaves a pocket of dead space under the
text. One long card quietly taxes every sibling, and the set reads ragged along
the bottom even though nothing is misaligned.

**The rule.** Any set of cells rendered at equal height must hold items of equal
**line count**, at every breakpoint. The quantum is a line, not a character —
check at the *narrowest* column the set ever renders in, because that is where a
body flips from four lines to five.

Write bodies to a character budget and state it in the component's docblock, the
way `components/home-v2/ProofBand.tsx` does. A budget is checkable in review;
"roughly the same length" is not.

**Four things break this even when the bodies are equal:**
- **A ringer cell.** One card carries a badge, a tag or an extra line the others
  don't. Take it out of flow (`absolute`) rather than letting two cards pay for
  it — see the "Default" badge in `components/trust/TrustBody.tsx`.
- **A title that wraps differently.** Equal bodies under a 1-line and a 2-line
  heading still rag. Either equalise the headings or floor them with a
  `min-h` of their maximum line count, which holds at every width where tuning
  characters does not.
- **`mt-auto` footers.** These relocate the void to mid-card; they do not remove it.
- **`flex-1` bodies.** The void becomes invisible to element measurement and
  perfectly visible to the reader.

**If the items genuinely can't be equalised, don't use an equal-height grid.**
Two-column *rows* whose heights vary freely carry zero trapped space by
construction — `/loan-products` is the reference.

**768 is the breakpoint that bites,** not mobile. At 375 almost every grid
collapses to one column and the defect disappears. A three-abreast grid at 768
gives ~216px columns, which is 13–18 characters a line.

**So: `md:grid-cols-3` is only for cards whose content is a short label.** A card
with a paragraph in it goes `lg:grid-cols-3` — one column until 1024, three
above it. A short-label set that correctly stays at `md:grid-cols-3` is
`components/home-v2/LifecycleSection.tsx`.

`components/home-v2/ObjectionsAndPillars.tsx` was listed here too until
2026-12-16 and was the counter-example: its cells carried three sentences
each, not a short label, so four abreast wrapped 8 of 12 lines at 1440 and
11 of 12 at 1024. It is now one hairline-divided band over one two-column
shell. The test is the CONTENT of a cell, never the number of cells.

**Trimming card sets will not shorten a page.** Recoverable height is zero unless
*every* cell in a row is short. "Trim and beautiful" and "too long" are separate
levers: page length is item count and section count, not trapped space.

**One token for in-card titles.** `text-display-4` is the size for a title inside
a card, everywhere. It was being improvised as 1.2 / 1.25 / 1.3 / 1.35 / 1.4 /
1.45 / 1.5 / 1.55 / 1.6rem across thirty call sites, which read as several
different systems in one scroll; all of them are now the token. It carries its
own `line-height`, so don't add `leading-tight` beside it. A `text-[Xrem]` on an
`<h3>` inside a card is a bug. (The two exceptions are prose headings inside an
article body, which are not card titles.)

**Section headlines are `display-1`.** `/insights` was running its section
headline at `display-2`, two registers below the identical slot on every peer
page. `display-2` is for a card-level or close-panel headline, not a section.

**One deliberate exception to protect:** `/krimos/kendra` "Many engines, one
mind" is a 3×3 whose centre tile is branded and intentionally sparse. It measures
as a defect and is not one.

---

## 15 · Copy on a living backdrop: quiet the backdrop, don't cover the words

A living backdrop (the woven ring, the platform canvas, the research render)
runs behind the copy on every route it covers. Where a run of copy stands
straight on it — no `well`, no glass card — **the backdrop is quieted in the
shape of the words.** Nothing is drawn on top of them: no panel, no plate, no
edge.

**Owner-chosen, 2026-12-01, after four rejected attempts:** *"fade the ring
itself wherever copy sits. No panels anywhere — the backdrop steps back for the
words,"* at a strength that *"clearly covers the backdrop behind the words, but
with no detectable edge."*

### Read this before changing anything here

Four builds were rejected in a row, and the reason each one failed is not what
it looks like. The framing "box vs halo" is wrong and produced three rounds of
swinging between extremes. **The two axes that actually govern this are:**

**1 · Continuous vs perforated.** A field only reads as a background once it
*fuses* — the solid reach must exceed half the inter-letter gap **and** half the
ink gap between lines. Below that the field is perforated, the eye integrates
across the holes, and a strand visibly runs behind the word and out the other
side. The rejected build measured **~10:1 contrast** at the glyphs while the
owner correctly reported "there is no background." Contrast was never the
failing metric.

**2 · Locatable edge vs unlocatable falloff.** The rejected panel held a
dead-flat plateau across ~1200px and then snapped back over ~4px — the eye
finds that boundary instantly. The `well` extends **much further** and nobody
has ever objected, because its falloff is spread over hundreds of px. **Extent
is not the defect. A findable edge is.** So: never a border, radius, hairline
or inset shadow in this treatment.

### The mechanism

**`filter: drop-shadow()`, never `text-shadow`.** `text-shadow` always re-blurs
the *original glyph*, so N stops at radius r never produce a solid region wider
than ~r/2 — stacking stops buys density, never reach. That is the trap the
third build fell into. `drop-shadow` works on the element's *rendered alpha*, so
each pass dilates the previous one and the opaque region genuinely grows.

It settles three old problems for free: the filter never sees the element's box,
so a `text-wrap: balance` heading with a 760px box and 550px lines yields a
550px field; filter output is **ink** overflow, so it cannot create the
horizontal scrollbar a negative inset did; and it paints *behind* clipped
gradient text instead of over it, so `.text-grad` needs no exception.

**The ramp is wide-and-opaque first, feather last.** The previous build had it
backwards — a 3.7px solid core against 8–15px letter gaps, with its reach spent
on a wide faint aureole that could never close them.

**The em ratio is LARGER for smaller text, not smaller.** This reverses what
this section said before. Fusion is governed by **line-height and tracking**,
not font-size: loose-leading body copy (1.6) needs a proportionally wider field
than tight display type (1.05), and uppercase mono labels at 0.14–0.18em
tracking need the widest of all despite being the smallest type. Hence three
variants, not one scaled rule.

**Light needs more solid reach than dark.** The canvas composites `multiply`
onto 0.91-luminance paper, so a strand can only darken and there is almost no
headroom; dark has the whole range to fall into. Light therefore carries its own
overrides. This asymmetry is why every earlier attempt looked defensible on dark
and failed on light.

**It goes on the typographic children, never on the `Reveal` wrapper.** Three
reasons, all real: framer sets `transform`/`will-change` on that wrapper; a
`filter` on an ancestor creates a **Backdrop Root** that silently disables
`backdrop-filter` on any `.glass` inside it; and a wrapper filter would halo the
CTA pill, which a `filter: none` on the child **cannot** undo — a descendant
cannot escape an ancestor's filtered subtree. Putting it on the children also
excludes CTAs structurally, since they are `<a>` and match no selector.

**Tag-scope the label rule.** `filter` does not inherit, but an unscoped
`.font-mono` matches the 29 inline mono spans in the codebase, stacking a second
filter on a span inside an already-filtered paragraph — a visibly heavier halo
mid-sentence. There is also an explicit `filter: none` guard on inline children.

### The backdrop does most of the work

Before touching the copy treatment, check the source. Two sitewide settings
matter more than anything local:

- **`WovenRingBackdrop` `opSettled`.** Light ran at **0.88 against dark's 0.51**
  — nearly twice as hot on the theme with a tenth of the headroom. Now 0.72
  (phone 0.68). This single change did more than any of the four copy
  treatments, and it adds no edges anywhere.
- **`.krim-ring-scrim` middle band.** It was tuned for nav and footer (0.55–0.62
  at the ends) and dropped to 0.16/0.12 across 26–64% of viewport height —
  exactly the band all the copy sits in. Now 0.22 light / 0.17 dark.

### What must not take it

- **Copy already held.** A `well` is the same idea at section scale; a glass card
  brings its own ground. Never both — `#proof` and `#start` carried `well` *and*
  `ground` and were double-washed.
- **Display type in genuine negative space**, such as the homepage hero inside
  the ring's open centre, and **grids of cards**, which hold themselves.

### How to verify — and what not to trust

**Do not gate on AA contrast at the glyph mask.** It reads ~10:1 on a state the
owner rejected as having no background. Keep it as a floor, never as the target.

**Ground continuity** is the metric that matches the perceptual problem: of the
non-ink pixels inside the text's own line boxes (`Range.getClientRects()` on the
*text nodes*, not the element box — the element box dilutes a balanced heading
by ~38%), what fraction is clear of the backdrop? Two traps, both of which
produced confidently wrong numbers here:
- **It must be directional.** The ring composites `multiply` on light and
  `lighter` on dark, and the ground is deliberately whiter/deeper than the page.
  A symmetric "within ΔL of the page" band scores the intended clearing as a
  failure — it reported 8–43% on a state that was fine.
- **It is unreliable below ~20px.** Most pixels in a 13px text rect are
  antialiased glyph edges; a strict ink mask counts them as ground and as dark,
  so small type scores far worse than it looks. Use it to find outliers against
  a known-good reference, not as an absolute floor.

**Settle the scroll before reading any rect.** The site sets
`html { scroll-behavior: smooth }`, so `scrollIntoView` is still animating when a
naive probe calls `getBoundingClientRect`; the clip lands on empty backdrop and
the run reports nonsense. Force `scroll-behavior: auto` and poll until two
consecutive reads agree. **Treat any isolated extreme outlier as a measurement
bug until proven otherwise** — real failures here are marginal, not catastrophic.

Also sweep every route at 375/768/1440 for console errors **and horizontal
overflow**, and check for nested filters and for any `.glass` whose
`backdrop-filter` is disabled by a filtered ancestor.

### Animating a filter to zero does not remove it (fixed 2026-12-02)

`/research`'s strand cards animated `filter: 'blur(6px)' -> 'blur(0px)'`.
**`blur(0px)` is still a filter**, so the wrapper stayed a Backdrop Root for the
life of the page and every `.glass` inside it lost its `backdrop-filter`: the
cards computed `backdrop-filter: blur(22px)` while rendering as flat panels.
Verified by walking each card's ancestor chain for a non-`none` `filter`, which
is the only reliable way to catch this — the property on the card itself looks
correct.

Animating to the keyword `'none'` is not a fix either: framer cannot interpolate
to a keyword, and the element is a Backdrop Root for as long as the property is
set at all. **Remove `filter` from the variants.** A slide and a fade carry an
entrance perfectly well.

The same rule applies anywhere a filter is used for an entrance. Before shipping
one, check whether any `.glass` sits inside it.

