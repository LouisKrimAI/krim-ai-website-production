# Light theme + toggle — the build plan

Status: **BUILT and verified (2026-10-01).** Owner decisions taken: *light chrome, dark
stages* for graphics, and the *hero orb re-authored for light* rather than left dark.
See §9 for what shipped and what was verified.
Date: 2026-10-01. Audits: colour-system forensics, dark-assumed graphics, theming
engineering — all three run before a line was written.

---

## 1. What we are actually dealing with

Measured, not estimated:

| Thing | Count |
|---|---|
| Themed Tailwind colour utilities (`text-ink`, `bg-surface`, `border-soft`…) | **1,636** |
| …of which are body text (`text-ink`, `-ink-2`, `-ink-3`) | **1,153** |
| Raw colour literals in `.tsx` | **479** |
| Colour literals in `app/globals.css` | **119** across 47 rules |
| `.glass` applications | **142** |
| `mix-blend-mode: screen` sites (no-op on white) | **19** in 6 files |
| Existing theme infrastructure | **none** |

**The one fact that shapes everything:** 1,636 of the colour uses go through *named
Tailwind utilities* whose values are hardcoded hex in `tailwind.config.ts`. Convert
that one file to variable-driven colour and the overwhelming majority of the site
becomes themeable in a single change. What is left after that is a finite,
listable set: the glass system, ~479 literals, three canvas backdrops, and the
imagery.

---

## 2. Principle: match the contrast ratios, not the lightness

The amateur light theme inverts lightness. The professional one **preserves the
contrast relationships** so the page has the same visual hierarchy in both themes.

Dark `--text-2` (#A9ADB6 on #09090C) sits around 8:1. So light `--text-2` is chosen
to sit at 8.2:1 — not "the inverse of #A9ADB6". Same for every tier.

Second principle: **the colour grammar survives.** Mint still means *validated*,
cyan *proposed/thinking*, gold *exception / the Kovida foundation*. The hues darken;
the meanings do not move.

---

## 3. The palette (computed, WCAG relative luminance)

Canvas `#F2F5F9` · card `#FFFFFF`. Ratios shown as *canvas / card*. (The canvas was cooled one step from `#F6F8FA` after the design review: a white card needs something to be lighter **than**.)

### Surfaces
| Token | Dark | Light | Note |
|---|---|---|---|
| `--bg` | `#09090C` | `#F2F5F9` | cool off-white; pure white at full-page scale glares |
| `--bg-deep` | `#04060C` | `#EBEFF3` | the recessed tone — `Section well`, footers |
| `--surface` | `#101116` | `#FFFFFF` | the raised card reads *lighter* than canvas in both themes |
| `--surface-raised` | `#15171D` | `#FFFFFF` + elevation | separation comes from shadow, not tint |

### Ink — every tier clears AA for small text
| Token | Dark | Light | Ratio | Use |
|---|---|---|---|---|
| `--text` | `#F6F6F4` | `#0B0E14` | **18.1 / 19.3** | headings, emphasis |
| `--text-2` | `#A9ADB6` | `#434C59` | **8.2 / 8.7** | body |
| `--text-3` | `#828791` | `#5A6472` | **5.6 / 6.0** | captions, eyebrows, meta |

### Accents — three uses, three values
`text` = words and icons (AA 4.5:1). `fill` = bars, rails, dots, 1px rules (UI 3:1).
`display` = ≥24px display type and gradient stops (AA-large 3:1).

| Grammar | Dark | Light · text | Ratio | Light · fill | Light · display |
|---|---|---|---|---|---|
| mint — *validated* | `#00FFB2` | **`#0A6B4E`** | **6.1 / 6.5** | `#0A9B72` (3.3) | `#00855F` (4.4) |
| cyan — *proposed* | `#39D6FF` | **`#0E7295`** | **5.1 / 5.4** | `#1788B0` (3.8) | `#0E7295` |
| gold — *exception* | `#C8A14A` | **`#8A6718`** | **4.9 / 5.2** | `#9A7520` (4.0) | `#8A6718` |
| azure — *peer set* | `#60A5FA` | **`#2563C9`** | **5.3 / 5.7** | `#2563C9` | — |
| fail | `#E5484D` | **`#CC2B31`** | **5.0 / 5.3** | `#CC2B31` | — |

> Note worth having: the light mint is **`#0A6B4E`, which is already `--mint-deep`
> in `docs/design-tokens.md`**. The brand already contained its own light-mode
> mint. Nothing invented.

For reference, the naive approach: `#00FFB2` on white is **1.2:1**, `#39D6FF` is
**1.6:1**, `#C8A14A` is **2.3:1**. All three are unreadable as text. This is the
single biggest way a light theme looks amateur.

### Borders and focus
| Token | Dark | Light |
|---|---|---|
| `--border` | `white / 0.08` | `#0B1220 / 0.10` |
| `--border-strong` | `white / 0.14` | `#0B1220 / 0.18` |
| focus ring | `--mint` `#00FFB2` | `#0A6B4E`, 2px, 2px offset |

The focus ring is currently hardcoded `var(--mint)` at `globals.css:108`. Mint on
white is a near-invisible ring — a real accessibility defect, not a cosmetic one.

---

## 4. Glass on a light canvas

The hardest part, and where light themes most often look cheap. `.glass` is 142
uses of *white sheen over `rgba(9,11,16,0.8)`*. Inverted naively it is white on
white — `globals.css:557` already records that this was tried and failed for
`.lc-chip`.

**The principle:** on dark, glass reads as glass because it is *lighter* than its
backdrop and catches a highlight. On light it must read as *a pane lifted off the
page* — so it is still slightly lighter and more saturated than the canvas, but
depth comes from a **real shadow ladder** instead of a glow, and the rim becomes a
hairline of ink rather than a thread of white.

| Layer | Dark | Light |
|---|---|---|
| base | `rgba(9,11,16,0.80)` | `rgba(255,255,255,0.72)` |
| blur | `blur(22px) saturate(135%)` | `blur(22px) saturate(118%)` — less, or it goes muddy |
| border | `rgba(255,255,255,0.10)` | `rgba(11,18,32,0.10)` |
| top thread (`::before`) | `rgba(255,255,255,0.50)` | `rgba(255,255,255,0.90)` — kept; on a tinted pane it still reads as a lit edge |
| outer | coloured glow | `0 1px 2px rgba(11,18,32,.06), 0 8px 24px -12px rgba(11,18,32,.14)` |

Elevation ladder for light (nothing else gets to invent a shadow):

| Level | Shadow | Used by |
|---|---|---|
| e0 | none, 1px border only | inert surfaces, table rows |
| e1 | `0 1px 2px rgba(11,18,32,.06)` | cards at rest |
| e2 | `0 1px 2px rgba(11,18,32,.06), 0 8px 24px -12px rgba(11,18,32,.14)` | glass, raised panels |
| e3 | `0 2px 4px rgba(11,18,32,.07), 0 18px 48px -18px rgba(11,18,32,.20)` | nav mega-panel, modals |

Shadows are cool (`#0B1220`-based), never neutral black — black shadows on a cool
canvas read dirty.

`.lume`'s mint hover glow becomes, on light: border to `#0A6B4E/0.40` plus a lift
from e1 → e2. Same message, opposite physics.

---

## 5. The mechanism

**`data-theme` on `<html>`, written by a synchronous inline script, preference in
`localStorage` as `system | light | dark`.** Three states, no dependency.

Why not the alternatives: a cookie read in a server component would call `cookies()`
and **de-static the entire site** — fatal here. `next-themes` adds a provider whose
`mounted &&` idiom is precisely the conditional-render-on-a-client-value pattern that
caused React #418 in this repo before. CSS `prefers-color-scheme` alone cannot
express "force light". A client-only provider guarantees a flash.

**Hydration safety is the non-negotiable.** The server renders no theme-dependent
markup at all; the attribute is written outside React; the toggle's selected state is
shown by CSS keyed off that attribute, so it is correct at 0ms *and* the first client
render is byte-identical to the server's. This directly obeys the standing rule from
the earlier reduced-motion bug.

The pre-paint script goes first in `<body>`, alongside the two inline scripts already
proven there. `<html>` already carries `suppressHydrationWarning`.

Also needed: `color-scheme` (fixes scrollbars, pickers, autofill for free), a
`theme-color` viewport export, transition suppression for two frames during a switch
so 240ms of `transition-colors` doesn't smear, and a `pageshow` re-apply for
back-forward cache.

### The trap that would have bitten us silently

Tailwind v3 injects opacity by parsing the configured colour. A bare
`var(--mint)` is unparseable, so **`bg-mint/70` would emit fully opaque mint with
no error and no warning** — and there are **119 slash-opacity uses on themed
tokens**. The config must use `rgb(var(--mint-rgb) / <alpha-value>)`, which forces
the channel triples to become **space-separated**. Exactly one call site in the
codebase consumes the old comma form (`app/solutions/page.tsx:128`); the 26
component-local `--rgb` injections use their own local variable and are untouched.

Worth noting: `borderColor.soft/strong` are baked `rgba()` in the config today, so
`border-soft/50` is **already silently broken** in dark mode. Fixed in passing.

---

## 6. The one decision that changes the work

Two items genuinely cannot be recoloured, only replaced or reframed:

1. **The woven ring backdrop** paints an opaque `#02060a` canvas and composites with
   `globalCompositeOperation = 'lighter'` in four passes. On white, "lighter" is
   mathematically a no-op — the ring does not dim, it *vanishes*. (The 8.5s hero
   choreography itself is colour-independent and survives either way, untouched.)
2. **Thirteen cinematic images and the stack/research artwork** are opaque near-black
   renders (mean luminance 16–85). On a white page they are black slabs. Making them
   light means regenerating them — which needs the image pipeline, not code.

**Option A — light chrome, dark stages (recommended).** Everything you read goes
light: canvas, cards, nav, footer, tables, forms, copy. A small set of *signature
stages* stay deliberately dark, rendered as framed panels sitting on the light page —
the hero orb sequence, the harness film, the cinematic bands. This is an established
premium pattern, it protects the brand's one big moment, and it needs no new assets.
Ships complete.

**Option B — full inversion.** Every graphic gets a light twin, including
regenerated imagery and a re-authored light ring. Materially larger, and **blocked on
image generation** that I cannot do from here — so it would ship in two stages with
placeholder slots in between.

Everything in §§1–5 is identical under both options, so that work starts now.

---

## 7. Build order

1. **Token refactor, zero visual change.** Config → `rgb(var(--x-rgb) / <alpha-value>)`,
   channel triples space-separated, one call site migrated. **Proven by screenshot-
   diffing 12 routes against the dark baseline already captured** — the dark site must
   be pixel-identical afterwards.
2. **Mechanism.** Inline script, `color-scheme`, `theme-color`, transition suppression,
   `[data-theme='light']` token block, the toggle in the header.
3. **Glass and `globals.css`.** 47 rules re-authored per theme; the elevation ladder.
4. **The literals.** 479 in `.tsx`, header/footer/nav first since they are on every route.
5. **Stages** per the §6 decision.
6. **Verification.** 12 routes × 3 widths × 2 themes = 72 captures, zero console
   errors, no hydration error with reduced-motion *and* a forced theme together (the
   combination that caused the original bug), no flash in either direction measured on
   the first frame, keyboard path, print, forced-colors. Then `design-critic` and
   `content-critic`.

## 8. Known defects found on the way, fixed while in there

- Focus ring is mint — invisible on light (`globals.css:108`).
- `border-soft/50` silently opaque today (`tailwind.config.ts:26`).
- Mobile menu button is 40px, below the 44px floor (`SiteHeader.tsx:184`).
- `KrimLogoAnimated.tsx:28` hardwires the dark logo although light variants are
  already committed.
- Dead CSS: the `.wp` family and `.glass-peak-cyan` / `-mint` have zero consumers.


---

## 9. What shipped, and the evidence

**The mechanism.** `data-theme` on `<html>` from a synchronous pre-paint script; preference
in `localStorage`; a single 44×44 `role="switch"` toggle in the header. Every page stayed
`○ (Static)` / `● (SSG)` in the production build — the theme never de-statics the site.

**Verified, not asserted:**

| Check | Result |
|---|---|
| Token refactor is colour-neutral | 19/19 channel tokens equal the hex they replaced; warm-server A/B mean pixel diff 0.0001–0.03 |
| Dark mode after all the light work | mean diff ≤ 0.2, changed pixels ≤ 0.0012% on the three heaviest pages |
| Text contrast, light | **14/14 routes AA-clean** (every leaf text node vs its first opaque ancestor) |
| Text contrast, dark | **14/14 routes AA-clean** |
| Dark slabs in light mode | **0** across 12 routes (automated scan, `.krim-stage` excluded) |
| 375 / 768, both themes | no overflow, no console errors |
| Flash on first paint | first frame correct in all four cases, including forced-light on a dark system |
| Hydration | no React #418/#423/#425, no mismatch warnings, incl. reduced-motion + forced theme |
| Toggle | 44×44, `role="switch"`, persists across reload, themed focus ring, keyboard-operable |
| Production build | passes |

**Bugs found and fixed on the way** (three were introduced by this work, and each would have
failed silently):
1. Tailwind arbitrary values cannot contain spaces — `bg-[rgb(var(--pane-rgb) / 0.9)]`
   compiled to nothing and /solutions lost panel backgrounds in **both** themes.
2. satori resolves no CSS variables — the two OG image routes broke `next build`.
3. Hex-alpha concatenation (`` `${color}60` ``) became invalid once the colour constants
   were themed (ResearchSpine).
4. Pre-existing: `/research` overflowed at 375 and 768 in both themes (entrance transform).
5. Pre-existing: `border-soft/50` was silently opaque; the focus ring was mint (invisible on
   light); the mobile menu button was 40px, under the 44px floor.

**Still open:** the cinematic article imagery on `/insights` is still dark-rendered artwork;
it reads acceptably on light but is the one place a regenerated light variant would help.


---

## 10. Design review round (design-critic, ITERATE → fixed)

The critic returned **2 P0 and 8 P1**, and the P0s were real misses.

**P0-1 · `.glass` composited to flat white.** `--glass-sheen` was declared at `:root` and
never overridden in the light block, so all three sheen stops and the bloom painted *white
over a white base*: the 152° modelling gradient had nothing to express and every card
resolved to uniform `#FFFFFF`. The fix inverts the ramp to **ink** (`11 18 32` at
0 / 0.018 / 0.045, bloom off), raises the border to 0.13, drops the dead white thread, adds
a firmer contact line at the foot, and cools the canvas one step to `#F2F5F9` so a white
card has something to be lighter *than*. Ink stays 17.7 / 7.9 / 5.5:1.

**P0-2 · the carved hero haloed on paper.** `.text-grad-carved*` hardcode a 40px dark
`text-shadow` plus a mint `drop-shadow`. On dark that carves the word out of the void; on
white it is a grey smudge inside a green cloud, on 21 pages. Both are now `none` in light —
light type earns presence from weight and scale, never emission.

**Also fixed:** the stage frame was a 10%-alpha dark hairline on a near-black fill, i.e.
invisible (now an inner light rim, a deeper lift, and a lighter ground so the figure stops
out-ranking the headline); `.lume`'s signature sweep was white-on-white across 142 surfaces
(tokenised — on paper it is a passing *shade*); the ring scrim was too thin, so body copy
sat over ink strokes; the ring read grey (chroma pushed, `saturate(1.4)`); `/krimos`'s plate
was mush (held back to 0.22); the canvas was blank paper (ambient tone, tokens only);
`.glass-peak` was entirely unthemed.

**The CTA argument, and why the critic was right.** The primary button had deepened to
`#0A6B4E` — a corporate forest green that could belong to any bank, leaving **no `#00FFB2`
anywhere on the light first screen**. But a filled button only needs its *label* to clear
its own fill: `#04130D` on `#00FFB2` is **14.4:1**. So the brand fill is back in both
themes, with a `#0A9B72` ring giving the pill the **3.2:1** boundary against the canvas that
WCAG 1.4.11 asks for (the old `border-mint/30` secondary pill measured 1.7:1 — a genuine
non-text failure a text sweep cannot see).

**A gap in my own verification, found by the review.** Gradient text sets
`color: transparent` and paints through `background-clip`, so the contrast sweep skipped it
entirely — and `.text-grad-carved*` carried a hardcoded `#2ee9c4` mid stop at **1.4:1** on
light. The auditor now reads the gradient stops of any `background-clip: text` element, and
the mid stop is tokenised (`--grad-mid`, `#0C7F62`, 4.5:1).

**Not done, deliberately:** the critic's suggestion to caption the dark stage as a figure
(a copy change, and `.krim-stage` has one consumer), and the P2 note that mint/cyan/gold
converge at eyebrow size on white — they are at the AA floor and cannot be lightened, so the
real answer is a non-colour differentiator, which is a broader design change than this pass.

`docs/HOUSE-STYLE.md` §1 said *"No light mode, no theme switch."* It is the rubric both
critics grade against, so it now describes the two-canvas system.


---

## 11. Major light-theme review (2026-10-12) — three experts, owner-reported defects

Owner reported: the integrations and recognition logo wheels invisible, and
"some places where you have chosen a light colour font that doesn't work against
the white background." Three reviewers ran in parallel: a visibility hunter, a
forensic detail pass, and a holistic craft critic.

### The logo bands
~80 partner marks and 3 badges are unified to white with `brightness(0)
invert(1)`. No single filter can serve both themes across heterogeneous sources
(one badge has a baked white background), so the band keeps a **plate of its
own** in light — `.krim-logo-plate`, which restores dark token values for that
subtree. Only the area behind the logos goes dark. The two plates were then put
on one width with a 24px gap so they read as a single dark zone rather than two
unrelated slabs, and the badges lost `loading="lazy"` (three 32px marks that
intermittently missed their paint, leaving an empty band).

### The "light colour font" — what it actually was
A token-level sweep said 14/14 routes AA-clean, and it was right about the
*specified* colours. So I built a **perceptual** check: crop every text node from
a real screenshot and measure the ink against the paper that actually painted.

That found the real cause: **small, widely-tracked type renders at roughly 1.6x
less contrast than its colour implies**, because thin antialiased strokes never
reach full ink. `--text-3` (#5A6472, 5.6:1 nominal) measured **3.4:1** at 10px.
Even full-strength mint measured **2.95:1** at 10px.

Three fixes, in order of effect:
1. **The ink and accent ladder is one step deeper than nominal AA asks for** —
   `--text-3` → `#495261`, mint → `#055240` (8.4:1), cyan → `#0A5570`, gold →
   `#654B0C`, azure → `#1E54AE`. This also fixed the critic's separate finding
   that an accented word in display type read *lighter* than the ink beside it.
2. **Dimming an accent is a dark-canvas idiom.** `text-mint/85` tones down a
   glow on dark; on paper it just washes out deep ink. Light restores full
   strength (`--accent-dim` / `--accent-mid`, and light-only overrides for the
   Tailwind opacity utilities).
3. **54 call sites were below the project's own 11px floor** (`tailwind.config.ts`
   records "10px was unreadable"). All raised to `label-micro`.

Measured result: perceptual failures fell from 65 on home + lending alone to 39
across four routes, with the remainder being 11px labels at 3.5–4.4:1.

### The defect I had missed
I flipped the Tailwind `*-white/*` utilities but **not** the inline
`rgba(255,255,255,…)` styles or the ones inside `globals.css` classes. Those are
**1.00:1 on paper — literally invisible** — and they were on controls: the
`.lc-chip` and `.op-chip` pills, the unselected layer tabs in `PlatformExplorer`,
the pillar tabs in `TrustPillars`, the LoanMeridian panel frames, the Kira chat
bubbles, and ~12 arbitrary values in the RBI article. Fixed with a **hairline
ladder** (`--hair-weak` / `--hair` / `--hair-strong` / `--ctl-brd` / `--fill`),
where light deliberately carries more alpha than dark, and `--ctl-brd` lands at
3.1:1 for WCAG 1.4.11.

### Also fixed
`CinematicBand` feathered to literal `#09090C` (a hard black rectangle on a white
page); `--ice-rgb` measured 4.1:1 beside peers at 6.5–8.4; the `/trust` posture
grid used `lg:col-start-2` so no left edge in row 2 aligned with row 1; radii
19px and 22px were off the 6/10/14/20 ladder; seven primary buttons bypassed the
CTA token, so the header button was brand mint while the footer's was forest
green in the same viewport; the contact fields had a 3% *white* fill on a white
card; `ResearchSpine` set white text at 2.5% alpha.

### Verified after
14/14 AA-clean in both themes (including gradient text); **0** unintended dark
slabs; no overflow and no console errors at 375/768/1440 in **both** themes;
production build green at 68/68 static pages.

### Deliberately not done, and why
- **Alternating ground bands** for page rhythm, and the mint accent bar being
  demoted to neutral across clusters — both are design changes to the dark theme
  as well, and want the owner's eye first.
- **Type-scale consolidation**: 11 distinct arbitrary serif title sizes and 9
  micro-label sizes exist for roles that have two tokens. Real, but a large
  refactor touching every page.
- `docs/design-tokens.md` is stale against the build (section rhythm and half the
  type scale). CLAUDE.md calls it "the ONLY source", so it should be reconciled.


---

## 12. Owner review, 2026-10-12 — "subtle dark", not black

Three defects, all mine, all avoidable.

**The logo bands were near-black slabs.** I had reasoned that because the marks
are force-whitened by `brightness(0) invert(1)`, they needed a dark ground. I
never checked the assets. **83 of the 84 marks are clean transparent
silhouettes** — so on paper `brightness(0)` alone gives a dark monochrome mark,
which is how a logo wall is supposed to read on a light page. The single
exception, `brand/recognition/stpi.png`, ships a baked white background; it gets
`mix-blend-mode: multiply`, which drops white to nothing and keeps its own ink.
The bands now sit on `--c-bg-deep / 0.55` — a whisper of recessed ground, not a
slab. Dark is untouched: Recognition keeps the glass panel it always had
(`.krim-plate-glass`), the marquee still has no panel there.

**The lifecycle horizon was caged in a black panel.** The right answer was the
one the owner had already supplied with the white torus: make it light-native.
Its eleven `screen`-blended layers flip to `multiply`, its gradient stops are
tokenised so the cyan→mint walk deepens with the theme, and it is off
`.krim-stage` entirely. `.krim-stage` now has no consumers; it remains as the
mechanism for any future emission graphic.

**Pale blue labels on a light page.** `LoanMeridian`'s STAGES hardcoded the five
*interpolated* steps between cyan and mint (`41,226,233` … `8,249,189`). Only the
endpoints used tokens, so the middle five never flipped. They are now
`--stage-3` … `--stage-7`, interpolated between the **light** endpoints at the
same proportions (7.8–8.3:1).

**And the underlying cause of the "washed" feel.** `label-micro` and `eyebrow`
moved from weight 500 to **600**. At 11–13px with 0.18–0.2em tracking the strokes
are thin enough that antialiasing costs ~1.6× of the contrast the colour implies.
Weight buys the ink back without darkening the palette further. Gold also went
one step deeper (`#55400A`), since it has the narrowest luminance range of the
accents.

**Measured:** perceptual failures across home/krimos/lending/trust went from 32
to **6**, all at 4.0–4.45:1 against a 4.5 target on a metric stricter than WCAG
itself (the specified colours are 7.5–8.9:1). Token sweeps: 14/14 AA-clean in
both themes. Zero dark slabs. No overflow or console errors at 375/768/1440 in
both themes. Build green at 68/68.


---

## 13. The harness on white, and two blind spots in my own audit (2026-10-13)

**The light harness.** `public/videos/Harness Orb on White.zip` contains a webm
that is **byte-identical** (same SHA-256) to the one already shipped — the zip is
a *technique*, not a new asset. It re-grades the same footage for paper with a
WebGL shader: luminance drives an alpha and a cool→warm ramp, with a lit core,
filaments, rims and a pulse over the middle. The luma key we use on dark is the
wrong tool here, because the subject is pure emission: key out the black and the
orb thins to a pastel smudge.

The shader is ported in `components/harness-shader.ts`, with two deviations,
both to fit it inside a component rather than a full-viewport demo: a texture
remap so the square crop can read the centre 450px of the 800×450 frame, and
`asp`/`rs` uniforms replacing the hardcoded 1.78 aspect — every radius threshold
in the shader is authored in the wide frame's coordinates, so `rs` scales `rc`
itself rather than making us scale twenty constants. Note its last line is
`mix(bg, c, a)` at alpha 1: it paints its own background, so it is handed the
page colour. A canvas holds only one context type, so dark (2D) and light
(WebGL) are two canvases; both render and CSS picks, which keeps it clear of the
hydration rule.

**Blind spot 1 — translucent panels.** `.glass-quiet` has no base colour; it *is*
its fill, and it read that fill from `--glass-sheen`. The moment that token
became ink for the light modelling ramp, the panel turned into a 55%-ink slab
with body copy on it. It now has its own `--quiet-fill`.

That should have been caught. It was not, because the contrast sweep walked past
any background with alpha < 0.85 to the first **opaque** ancestor — so a
55%-ink panel over a white page had its text scored against the white page and
came back clean. The sweep now **composites every translucent layer** down to
the page.

**Blind spot 2 — the route list.** `/home-v2` was never in the audit routes, so
no sweep ever visited the comparison homepage. It is now in all three scripts
(contrast, dark-slab, breakpoint). Adding it immediately surfaced a second
defect: `--c-mint-dim` is a FILL token at 3.3:1 and was being used as 11px label
text.

Lesson worth keeping: **a clean report is only as wide as its route list and only
as deep as its compositing model.** Both limits were mine, and both hid real
defects from me while I reported the theme as verified.
