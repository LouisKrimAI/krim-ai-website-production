# Krim — design tokens

A **starting palette and system** for **krim.ai** — a springboard, not a cage. The colours and fonts below were sampled from the Krim deck and the orb asset to give the build a coherent, on-brand point of departure. **The deck does not constrain the site.** The designer is expected to extend this system, re-tune it, introduce new colours/treatments/imagery, and depart from it with rationale wherever a stronger idea earns it. The only hard rule is brand coherence (it must still read as Krim) and accessibility. Ambition is the default; "looks like the deck" is a failure, not a goal.

> Brand essence to honour while you explore: sovereign, epistemic, precise, engineered, quietly literary — an *operating system* for regulated intelligence, not a typical SaaS marketing site.

---

## 1. Colour

All values pixel-sampled from the deck PDF.

| Token | Hex | Source / use |
|---|---|---|
| Canvas (page base) | `#09090C` | Deck slide background — the near-black field everything sits on |
| Canvas (hero / deepest) | `#04060C` | The orb asset's stage background; use for the hero section |
| Mint — primary accent | `#00FFB2` | The KRIM wordmark + every primary accent in the deck |
| Gold — secondary accent | `#C8A14A` | Eyebrow labels + tick-underlines (used sparingly) |
| Warm white — headlines | `#F6F6F4` | Serif display headlines |
| Muted — body | `#A9ADB6` | Body copy, supporting text |
| Azure — peer identity | `#60A5FA` | Identity hue for a set of peers only (homepage TrustPillars, /loan-products family panels). Never a meaning colour: mint stays validated, cyan thinking, gold boundary. |
| Panel tone | `#2A2C33` | Approx. border/edge tone of the deck's bordered panels |

### Orb hero colours (from the asset)
The orb renders at `hue=210` — a **blue-cyan** glow, not mint:

| Token | Hex |
|---|---|
| Orb stroke (bright) | `#39D6FF` |
| Orb highlight (pale) | `#BFEFFF` |
| Orb canvas | `#04060C` |

**Strong default — cyan.** Keep the orb at `hue=210` (cyan): cyan = thinking, mint = validated/brand, so the cyan orb resolving toward the mint brand as the logo arrives is a deliberate "ignition" beat. (The exact hero choreography lives in `KRIM-BRIEF.md` / `HomeHero.tsx`.)

### Built scale (CSS custom properties)

```css
:root {
  /* Base / surfaces */
  --bg:            #09090C;   /* page */
  --bg-deep:       #04060C;   /* hero stage, deepest wells */
  --surface:       #101116;   /* panel base */
  --surface-raised:#15171D;   /* hover / elevated panel */

  /* Borders (alpha over --bg) */
  --border:        rgba(255,255,255,0.08);
  --border-strong: rgba(255,255,255,0.14);
  --border-mint:   #00FFB2;   /* the one accent card per view */

  /* Text */
  --text:          #F6F6F4;   /* headlines */
  --text-2:        #A9ADB6;   /* body */
  --text-3:        #828791;   /* captions, footer, eyebrow-dim — lifted from #6B6F78 for AA at small sizes (~5.4:1 on canvas) */

  /* Mint (primary) */
  --mint:          #00FFB2;
  --mint-bright:   #5CFFCB;   /* hover / glow */
  --mint-dim:      #00C98C;   /* pressed */
  --mint-deep:     #0A6B4E;   /* fills behind dark text */
  --on-mint:       #04130D;   /* text on a mint fill */

  /* Gold (secondary — use sparingly) */
  --gold:          #C8A14A;
  --gold-dim:      #A8843A;

  /* Orb */
  --orb-canvas:    #04060C;
  --orb-stroke:    #39D6FF;
  --orb-highlight: #BFEFFF;

  /* Validator states (for the Kendra runtime diagram) */
  --pass:  #00FFB2;
  --amber: #C8A14A;
  --fail:  #E5484D;   /* [CONFIRM] — not in deck; chosen to sit beside mint/gold */
}
```

### Tailwind theme extension

```js
// tailwind.config — theme.extend
colors: {
  bg:        { DEFAULT: '#09090C', deep: '#04060C' },
  surface:   { DEFAULT: '#101116', raised: '#15171D' },
  mint:      { DEFAULT: '#00FFB2', bright: '#5CFFCB', dim: '#00C98C', deep: '#0A6B4E' },
  gold:      { DEFAULT: '#C8A14A', dim: '#A8843A' },
  ink:       { DEFAULT: '#F6F6F4', 2: '#A9ADB6', 3: '#828791' },
  orb:       { stroke: '#39D6FF', glow: '#BFEFFF' },
},
borderColor: { soft: 'rgba(255,255,255,0.08)', strong: 'rgba(255,255,255,0.14)' },
```

---

## 2. Typography

**Deck reality (embedded fonts):** the deck was built in office defaults — **Georgia** (serif display), **Consolas** (mono eyebrows), **Calibri** (body). These read fine in a deck but are not a top-tier *website* type system. Recommended web-quality equivalents that preserve the exact character:

| Role | Deck font | `[DECISION]` Recommended web face | Fallback |
|---|---|---|---|
| Display serif (headlines) | Georgia | **Newsreader** — strong default | Georgia |
| Eyebrow mono (uppercase labels) | Consolas | **IBM Plex Mono** | ui-monospace, Consolas |
| Body sans | Calibri | **Inter** | system-ui |

**Strong default — Newsreader.** A good editorial, high-contrast serif with real character — already a step up from the deck. Body **Inter**, eyebrows **IBM Plex Mono**. Treat this as the starting pairing; the exploration phase may propose a more distinctive typeface system (a different display serif, a contrasting grotesk, a characterful mono) if it raises the bar. Type is a primary design lever here — use it boldly.

```css
:root {
  --font-display: 'Newsreader', Georgia, 'Times New Roman', serif;
  --font-mono:    'IBM Plex Mono', ui-monospace, Consolas, monospace;
  --font-body:    'Inter', system-ui, -apple-system, sans-serif;
}
```

### Scale & treatment
Modular scale ~1.25 (major third). Display is fluid via `clamp()`.

> **`tailwind.config.ts` is the implementation and it wins.** This table was
> reconciled to it on 2026-12-02 after an audit found the doc and the build had
> drifted apart: the doc declared seven sizes, the build ships thirteen, and six
> of the seven had different values. Auditors had been grading the site against
> numbers it never used, and the stray `rounded-[14px]` / `rounded-[20px]`
> values in the codebase are fossils of this doc's old radii. **If you change a
> value, change `tailwind.config.ts` first and copy it here.**

| Token | Size | Line-height | Weight | Tracking | Use |
|---|---|---|---|---|---|
| `display-hero` | `clamp(3rem, 6.6vw, 5.75rem)` | 1.04 | 400 | `-0.02em` | Hero headline |
| `display-1` | `clamp(2.3rem, 4.6vw, 3.9rem)` | 1.08 | 400 | `-0.015em` | Section headlines |
| `display-2` | `clamp(1.6rem, 2.4vw, 2.05rem)` | 1.2 | 500 | `-0.01em` | Sub-section titles |
| `display-3` | `clamp(1.7rem, 3.2vw, 2.5rem)` | 1.14 | 400 | `-0.012em` | Between 1 and 2 |
| `display-4` | `clamp(1.25rem, 1.6vw, 1.45rem)` | 1.3 | 500 | `-0.005em` | **In-card titles — the only token for an `<h3>` in a card** |
| `display-figure` | `clamp(3rem, 5vw, 4.75rem)` | 1 | 400 | `-0.022em` | Impact figures. Outranks `display-1` so a numeral never reads as a second headline voice; tabular so a grid of figures aligns |
| `eyebrow` | `0.8125rem` | 1 | **600** | `0.2em` UPPERCASE | Mono section labels |
| `label-micro` | `0.6875rem` | 1 | **600** | `0.18em` UPPERCASE | Smallest label allowed. Nothing below 11px |
| `body-lg` | `1.25rem` | 1.62 | 400 | — | Lead paragraphs |
| `body` | `1.0625rem` | 1.62 | 400 | — | Body copy |
| `body-sm` | `0.875rem` | *inherits* | 400 | — | UI/secondary sans: nav CTA, footer links, region switcher, card sub-copy. **Sets font-size only** — the call site keeps its own `leading-*` |
| `article` | `1.5rem` | *inherits* | 400 | — | Long-form article `<h2>` and pull-quotes. **Sets font-size only**; fixed, not a clamp, because the prose column is a fixed 640px |
| `caption` | `0.8125rem` | 1.55 | 400 | — | Footnotes, metadata |
| `mono-data` | `0.875rem` | 1.4 | 500 | `0.02em` | Stat labels, tags |

**Letter-spacing utility — `tracking-label` (`0.08em`).** The one tracking value that is not bundled into a `fontSize` entry. 14px uppercase mono needs more than `mono-data`'s native `0.02em` to stay legible, and `eyebrow`'s `0.2em` overflows a narrow label track. Use it only for uppercase mono labels in a constrained column (the /lenders constraint ledger is the original). Never write `tracking-[…]` inline.

**Weight 600 on `eyebrow` and `label-micro` is load-bearing, not styling.** At
11–13px with 0.18–0.2em tracking the strokes are thin enough that antialiasing
costs roughly 1.6× of the contrast the colour implies — these labels measured
3.5–4.4:1 on paper at otherwise AA-passing colours. The weight buys the ink back
without darkening the palette. **A hand-rolled `text-[11px]` with its own
tracking silently drops that weight and fails AA.** Use the token.

**`body-sm` and `article` carry no line-height, deliberately.** Both were added
(2026-12-15) to retire sizes the codebase had already standardised on by hand:
`text-[1.5rem]` appeared **106 times** across 24 files, and the sans scale had
**no step between `caption` (13px) and `body` (17px)**, so page chrome improvised
13.5 / 14 / 14.5 / 16.5px — four sizes, three of them half-pixel. Because the call
sites already set their own `leading-tight` / `leading-snug` / `leading-relaxed`,
these two tokens declare `font-size` alone, so adopting them changed nothing
visually. That is the exception, not the pattern: **every other token in the table
bundles its line-height and you must not override it.**

A half-pixel font size is always a bug. The one sanctioned exception is type
inside a *depiction* of a product UI (the console mock-up on `/solutions`), which
is a graphic, not prose, and is not governed by this scale.

Rules: headlines serif; eyebrows wide-tracked uppercase mono; body in `--text-2`.
Lead each section with one self-contained, quotable serif claim. An `<h3>` inside
a card is `display-4` — a `text-[Xrem]` there is a bug, not a choice.

---

## 3. Spacing, radii, borders

```css
:root {
  /* 4px base scale */
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px;
  --space-6:24px; --space-8:32px; --space-12:48px; --space-16:64px;
  --space-24:96px; --space-32:128px;

  /* RECONCILED to app/globals.css 2026-12-02. The doc previously said
     --r-lg:14px and --r-xl:20px, which the build has never used. */
  --r-sm:6px; --r:10px; --r-lg:16px; --r-xl:22px;

  /* three section rhythms, not one; `Section` takes pad="tight|default|air" */
  --section-y:       clamp(48px, min(7.2vw, 9.5vh), 152px);
  --section-y-tight: clamp(36px, min(5vw,   6.5vh), 104px);
  --section-y-air:   clamp(64px, min(9.5vw, 12vh),  200px);
  --measure: 68ch;                          /* max text line length */
}
```

**Radius: four values, and `rounded-2xl` is not one of them.** Tailwind's default
`rounded-2xl` is 16px, which equals `--r-lg` *by coincidence* — it does not
reference the token and will silently diverge the moment `--r-lg` moves. Use
`rounded-lg`. Likewise `rounded-[21px]` hand-computes a `calc()` that
`.hue-inner` already does; use `calc(var(--r-xl) - 1px)`.

**Panel treatment (the deck's signature card):**
```css
.panel {
  background: rgba(255,255,255,0.02);
  border: 1px solid var(--border);
  border-radius: var(--r-lg);
  padding: var(--space-8);
}
.panel--accent { border-color: var(--border-mint); }  /* ONE per view max (e.g. Kendra) */
```

Layout: a real 12-column grid, generous whitespace, intentional asymmetry. Running header (KRIM top-left, section label top-right) and footer ("The AI your regulator can read." + triangle mark). No three-icon filler rows; no decorative gradients.

---

## 4. Motion

Easings — refined, no bounce:

```css
:root {
  --ease-out-soft: cubic-bezier(0.16, 1, 0.30, 1);   /* entrance settle (default) */
  --ease-in-out:   cubic-bezier(0.65, 0, 0.35, 1);   /* moves between states */
  --ease-standard: cubic-bezier(0.40, 0, 0.20, 1);   /* hovers, small UI */

  --dur-fast: 150ms; --dur: 240ms; --dur-slow: 420ms;
}
```

Site-wide: scroll-reveals (fade + 12–16px rise on `--ease-out-soft`), engineered hover states (border/again brightening, subtle translate), GPU-only transforms (opacity/translate/scale). Everything wrapped in `prefers-reduced-motion: reduce` → render final state instantly.

**Hero choreography:** defined in `KRIM-BRIEF.md` (the spine) and built in `components/home/HomeHero.tsx` — do not re-spec it here. In short: a small orb grows on one smooth curve out to full size as the living backdrop, then the Krim logo fades in, then the words ~1s behind; reduced-motion jumps to the settled state. (An earlier "orb → pinhead → logo flies into the header" timeline was retired — ignore any such description.)

---

## 5. Quick reference

- Canvas `#09090C` · Mint `#00FFB2` · Gold `#C8A14A` · White `#F6F6F4` · Body `#A9ADB6`
- Serif headlines (white) · mono eyebrows (mint/gold, uppercase, wide-tracked) · sans body
- One mint-bordered accent card per view · faint-fill panels · real grid · big whitespace
- Motion subtle, GPU-only, reduced-motion-safe · hero plays once/session
