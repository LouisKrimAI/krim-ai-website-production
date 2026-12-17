# AGENT-LOOPS — how Krim's site gets built to a spectacular bar

This is the **operating manual for the agents** that build and maintain krim.ai. Its job: make the loops *purr* — every change ends up consistent, optimised, meticulous, and on-brand, **without the reviewer having to point out basic misses.** If a defect reaches the user that a check here would have caught, the loop failed — fix the loop, not just the defect.

> **Meta-rule (read first): judgment over rote.** These rules and the rubric in `HOUSE-STYLE.md` are guardrails, not a straitjacket. Apply expert design judgment and best practice first. If a rule applied literally makes the page *worse*, the rule is being misapplied — step back and design. (HOUSE-STYLE §12.)

---

## 1 · Single sources of truth (never contradict these; never duplicate them)
| Topic | Source | One-liner |
|---|---|---|
| Positioning, word choice | `docs/POSITIONING.md` (§11) | **Banking** = market/ambition (heroes). **Banking & financial services** = formal descriptor (meta/identity). **Lending** = the flagship/concrete. **"Regulated operations"** = secondary horizon only — never the lead. |
| Design & voice rubric | `docs/HOUSE-STYLE.md` | How a page looks, reads, moves. §11 = quality bar + self-QA. §12 = judgment + images-behind-text. |
| Facts / claims | `docs/krim-content.md` | Every number/claim. Don't invent customers, metrics, deployments. |
| Brand name | always **Krim**, never "Krim AI" | anywhere on the site. |
| Layer registry | `components/krimos/layers.ts` | Kula · Kira · Karta · Kendra · Kriya · Kovida (deck order). |

## 2 · The experts (the MoE) — who to pull in, and for what
Invoke the specialist agent that owns the dimension; don't eyeball what an expert can measure.
- **krim-copy-strategist** — wording, headlines, sublines, de-densing.
- **krim-visual-designer / web-layout-architect / motion-studio-director** — layout, hierarchy, signature visuals, motion.
- **content-critic** — copy vs voice + facts + scannability (grades, returns fixes).
- **design-critic** — holistic visual craft vs HOUSE-STYLE + homepage anchor.
- **design-detailer-critic** — *forensic*, measured: off-scale type, 1–2px misalignment, broken rhythm, responsive breakage. **This is the one that catches alignment misses — use it on every card grid.**
- **frontend-render-critic** — correctness, hydration, image/font, measured CWV.
- **seo-geo-critic** — metadata, JSON-LD, canonicals, discoverability.
- **claim-floor-voice-critic** — over/under-claim vs POSITIONING.

## 3 · The pipeline — the definition of done (every change runs this)
1. **Orient** — read the relevant SoT (§1). For copy, POSITIONING + krim-content; for layout, HOUSE-STYLE.
2. **Build** to the bar (HOUSE-STYLE), applying judgment.
3. **Self-QA, measured** (§4) — at desktop **and** mobile width. Fix everything found.
4. **Critic gate** — route to the owning expert(s) in §2 for any non-trivial change; apply their fixes; re-run until SHIP.
5. **Compile gate** — `npx tsc --noEmit` (safe) during work; **`npm run build` only with the dev server stopped** (building against a live dev server corrupts `.next` and white-screens the site — a real incident; restart dev after).
6. **Done** = self-QA clean + critics SHIP + build green + change matches the SoT. Not before.

## 4 · Measured checks (don't eyeball what you can measure)
Run these against the running app (preview_eval / preview_inspect) — they are the checks that would have caught past misses:
- **Card-set alignment:** for any repeated card/grid, measure the baseline of the repeated element (button/divider/title) across items — assert equal **±1px**. (Caught the Kendra/Kula misalignment only after measuring; do it by default.)
- **Word logic:** `grep -rn "regulated operations"` in visible copy → must not be a *lead* descriptor; banking-led per POSITIONING §11.
- **Highlight presence:** every content section should light its load-bearing words (mint/cyan/ink). A section with zero highlights is usually under-styled.
- **Image-behind-text legibility:** if text sits over an image, confirm contrast — the image must have negative space, be faded enough, or carry a scrim *behind the words* (centre, not edges). A bright full-bleed strip under centred text is a defect.
- **Names:** consistent across breadcrumb/title/nav/hero/body. "Krim" never "Krim AI".
- **Build/types:** tsc clean; build green; zero console errors; zero CLS.

## 5 · Resolved tensions (so the rubric isn't read as contradictory)
- **Highlights:** prefer one mint-accent card per view, **but repeat the highlight when it earns engagement** (HOUSE-STYLE §4/§10/§11). The test is "is each use load-bearing?", not a count.
- **Graphics:** signature graphics (orb, stacked-layers, flywheel, cinematic bands) are **wanted** — the anti-slop ban (§7) targets fake dashboards/gauges/contraptions, *not* deliberate brand visuals. Don't strip them.
- **Motion / typewriter:** the homepage hero's arrival type-in is the **one sanctioned** typewriter beat; never on ordinary copy (§6).
- **Logo:** header + footer use the **dynamic animated mark** (moving dots), not a static lockup.
- **2-column vs centred sections:** both are fine; just don't leave a headline looking "randomly shoved left" beside other full-width sections (§12).

## 6 · Anti-patterns we have actually shipped (catch these yourself)
Misaligned card sets — **specifically (owner-caught 2026-08-20): vertically-centred cards in a cluster. `justify-center` on equal-height cards (`auto-rows-fr`/`h-full`) floats longer-bodied cards' content to a different height, so headings drift out of line. TOP-ALIGN every card in a cluster (`justify-start`); one cluster, one rule; never mix a centred card among top-aligned siblings.** · "regulated operations" as a lead · dark/busy image under centred text · bland equal-weight walls of text · dense spec-sheet enumeration ("X does A, Y does B…") · number-led headings ("Eight modules…") · naming drift (Writing vs Insights; the staff twin is **Kula** and it lives inside **Kupa Desk**, the browser workspace — two things, two names (owner decks, Dec 2026; this supersedes the 2026-10-01 retirement of the Kupa name). The customer twin is **Kira**. **Krimkar** stays retired) · "Krim AI" · forgetting highlights · building with the dev server running · **AI-prose tells: em-dash overuse (the same "— x —" construction in every card blurb) and the "X, not Y" antithesis cliché ("software co-workers, not chatbots").** · **try-hard copy: cryptic fill-in-the-blank nav labels (the When/What/Who/Where word game), contorted headlines that strain grammar for cadence ("sharper for having run", "rules already inside them"), meta-label headlines that describe the section instead of saying something ("Why it holds together"), and strained metaphors ("a drawer of point tools").** · **under-weighted standalone lines (shipped 2026-07-22 AND again 2026-07-27, owner-caught TWICE): a centred pull-quote / closing chord / section footnote rendered at body-ish size in dim ink (`text-[1.15rem] italic text-ink-2`, or a trailing `text-body text-ink-3` pointer) floating over imagery or the ring. A standalone line that closes a section is a display moment — `text-display-2`+, `text-ink`, a canvas-halo text-shadow (or glass backing) over any busy backdrop. A small dim trailing "pointer" paragraph is usually just link-litter — DELETE it, don't shrink it.** · **feature-copy with no outcome (shipped 2026-07-27, owner-caught): a section that describes WHAT a feature is, often twice ("a twin tuned to your role… every team reads through its own twin"), and never says the IMPACT. Every feature section must name the outcome the buyer feels — the day not lost, the argument ended, the cost that stops growing — not just the mechanism. Lead the heading with the outcome ("End the argument over whose numbers are right"), support with the feature. Repetition = you have one idea dressed as two; cut to one.**

> **Two MANDATORY pre-commit self-QA greps (these defects have shipped repeatedly — automate the catch, don't trust the eye):** (1) `grep -rn "text-ink-3\|italic\|text-\[1\.[0-3]" <changed files>` → every hit that is a STANDALONE line (not an inline caption/eyebrow) must be justified or deleted/promoted; (2) for every feature section touched, ask out loud "what's the outcome sentence?" — if there isn't one in the copy, the section is not done. Run BOTH before reporting any copy/section change complete.

> **Copy must read like a person wrote it, not a model (HOUSE-STYLE §10/§11/§13).** The tone is fine; this is about the obvious tells (em-dash overuse, "X, not Y") AND about try-hard copy that sounds dumb. After drafting ANY copy, run the **language-and-sense check (HOUSE-STYLE §13)**: read it aloud, deletion test, do the first three words name what the thing IS, filing-cabinet test, is it true + concrete, boardroom test. A nav-card descriptor is a definition, not a riddle; a headline must read naturally on first pass. The `content-critic` enforces §13 and flags these — fix by saying the true thing plainly, not by adding a different flourish.

## 7 · Open items the loop is tracking
- **Demo-booking rebuild** — `/contact` runs an unsanctioned Cal.com embed; rebuild to Calendly + Supabase lead capture + follow-up email sequence (see memory `demo-booking-rebuild`). Confirm stack before building.
