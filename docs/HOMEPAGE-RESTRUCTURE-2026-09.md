# Homepage restructure — plan (2026-09-22)

Source: two external assessments comparing krim.ai with Kastle.ai, reviewed by a panel
(IA strategist, copy strategist, claim-floor critic, sceptical-buyer auditor, design lead).
Owner's brief: the site is not bad, so **restructure the flow, don't rebuild**.

---

## 1. What the reports are actually saying

Stripped of detail, there is one diagnosis and it is right:

> **The vocabulary arrives before the mental model.**

Measured on the local homepage: about 13 Krim names and ~20 coined terms, seven of which
appear before the reader has anything to hang them on. The validation gate is *described*
four times (lifecycle strip, pillars, harness, stage console) and *shown* once, in section
eight. The eight-stage lifecycle is drawn twice, six sections apart. The page is ~13,000px
on desktop and ~16,700px on mobile.

The second point is about proof, and it needs care. A competitor's proof bar is built from
their own history; ours is built from what a buyer can check for themselves. That is the
stronger hand here: impact figures presented as modelled, a 30-day proof of value scored on
the buyer's own data, published research, and — strongest of all — a co-worker action being
*refused* on screen. Nobody else in this category shows their AI declining to act.

**Site rule on figures.** Every impact number is modelled and is labelled as such, with the
canon framing: modelled on a mid-sized lender's book at full deployment, measured against
the institution's own baseline in the 30-day proof of value. The site never discusses
deployment status, customer counts or company stage in any direction. State the modelled
figure, name the model, move on.

**Where I disagree with the reports.** They want the category renamed to "governed
execution layer". That is narrower than what Krim sells: it covers the agents and the gate
but not the borrower side, the record or the world model. Keep "the operating system for
lending" (POSITIONING §11) and take the deck's *permission* idea as the mechanism line
instead. Also leave behind: "twelve surfaces / thirty workloads" (not in canon, and the
count can't be verified) and the "Kastle = L3" tiering (it rates a named competitor inside
our own taxonomy). Any deck line that volunteers commercial status stays off the site.

---

## 2. Message hierarchy to consolidate on

| Layer | Line |
|---|---|
| Brand | Krim · Safe Superintelligence |
| Thesis | Sovereign Superintelligence, for Safe Automation |
| Category | KrimOS, the operating system for lending |
| Mechanism | AI co-workers run the loan; your policy clears every action they take before it runs |
| Proof | A refusal is recorded as carefully as an action |

---

## 3. Phase 0 — claim fixes (do FIRST, before any reordering)

The restructure promotes exactly the content that is currently over the claim floor. Fixing
it afterwards means publishing it louder first. Each of these is a P0 from the claim critic,
checked against `docs/internal/krimos-deck-vs-build.md`:

| # | Where | Problem | Fix |
|---|---|---|---|
| 1 | `LifecycleOverview.tsx`, `TrustPillars.tsx`, `HomeBody.tsx` §8 | "every action validated" is wider than the build | "every action a co-worker takes" |
| 2 | `TrustPillars.tsx` | "No route around the gate. The validation path is the execution path." | False: direct writes are checked after, advisory. Cut. |
| 3 | `TrustPillars.tsx`, `PlatformExplorer.tsx` | "Stop it in one click" / "one-click pause or rollback" | Not built. Use review queues, role-based approval, versioned policy, agent rollback |
| 4 | `TrustPillars.tsx` | "three-day audit response, answered in minutes", "inspections answered same-day" | Unmeasured. "Any co-worker decision, traced to its rule and reason" |
| 5 | `PlatformExplorer.tsx` | "500+ actions" | Code has ~350–400. "Hundreds of" |
| 6 | `PlatformExplorer.tsx` | "every channel", "in the customer's own language" | Voice covers 11 languages; Kira English + Hindi; WhatsApp replies template-only |
| 7 | `LoanMeridian.tsx` | "regulatory submissions on demand" | Not built |
| 8 | `AgentHarness.tsx` | "fair-lending rules" | A per-action gate can't catch disparate impact. "your policy, conduct and consent rules" |

**Owner decisions inside Phase 0** (I won't change these unilaterally):

- **"33 validators"** (13 files) and **"50+ languages"**. The code has ~10 orchestrator
  components and 11 voice languages. Canon says 33 is confirmed; the build read disagrees.
- **"40+ connectors into your core, LOS and LMS"** plus the ~80-logo marquee
  (`IntegrationsMarquee.tsx`, includes Temenos, nCino, OpenAI, Visa). There are no LOS/LMS
  connectors; data arrives by CSV/SFTP. Procurement will ask for this.
- **"Inside your own walls" / on-prem by default.** There is no packaged on-prem install.
- **The five encoded markets** (US, UK, India, Nigeria, Brazil). A 2026-09-22 read of
  `origin/GTM` finds jurisdictions for India and the US only; UK, Nigeria and Brazil have
  no code at all. This one reaches beyond the homepage: /trust, /lending and the regional
  variants all rest on it.

---

## 4. Phase 1 — the new flow (12 sections → 10)

| # | Section | Change |
|---|---|---|
| 1 | Hero | Unchanged visually. Copy decision below. |
| 2 | What it runs (`#lifecycle`) | Keep. Replace the three outcome cards with a two-sided band: **your borrowers** / **your back office**. Plain words, no Krim names. Point "Explore every stage" at /lending. |
| 3 | How it stays safe (`#intelligence`, moved up from 8) | The page's most important move. Absorb `#challenge` (its three problems map one-to-one onto check, record, learn) and the harness argument. Wrap the existing refused-call demo in five steps: **propose → check → run or hold → record → learn**. Plain words lead; Pramāṇa / Doṣa / Yogyatā become a small gloss. |
| 4 | Proof (new, assembled from existing parts) | Currency-neutral figures from /lending#impact, labelled *modelled at full deployment*; the 30-day proof of value and what it scores; "works with your systems" and the recognition strip, both moved up from §10. Confident framing, no commercial-status commentary. |
| 5 | The system (`#platform`) | Replace `PlatformExplorer` with a compact `PlatformLayers` map in deck order (Kula / Kira / Karta / Kendra / Kriya / Kovida). This is the **first** place Krim vocabulary appears, and each name carries a plain tag. |
| 6 | Kovida (`#flywheel`) | Move here, after the stack it sits under. Cut the pull-quote card that repeats the paragraph. |
| 7 | Sovereign & controllable (`TrustPillars`, moved down) | Swap "Trustworthy" (now shown in §3) for "Sovereign". This becomes the thesis block. |
| 8 | How you start (`#start`) | Keep. |
| 9 | Close (`#close`) | Trim; the thesis line lands here. |
| — | `#who` (`LoanMeridian`) | Move to /lending (or /krimos). It redraws §2's lifecycle and explains the gate a third time. Extract `STAGES` into a data module first — `LifecycleHorizon` imports it. |
| — | `AgentHarness` + `HarnessVideo` | Cut. The argument moves into §3; the video already lives on /research/safe-agent-harness (and needs a perf fix there: per-frame luma key, ignores reduced motion). |

Estimated result: ~10,500px desktop (−19%), ~12,600px mobile (−24%); signature visuals
from about eight down to three; one product name before §5.

---

## 5. The hero — owner decision

First, confirm the current copy. Memory records a 2026-07-15 lock on "Sovereign
Superintelligence / for Safe **Automation**" with the subline "Agentic lending operations,
under your control." The code has said "for Safe **Autonomy**" with "All-in-one agent
solutions for lending services" since 19 July. **Which is intended?**

Timing matters: on a first visit the headline appears at ~5.6s, the subline at ~7.1s. A
ten-second visitor reads for about three seconds, and the subline is the only product line
they see.

- **Option A — lock holds.** Change only the subline to carry the category:
  *"The operating system for lending. AI co-workers do the work; your policy clears every
  action before it runs."* §2 then does the explaining, which is already the house pattern.
- **Option B — unlock (my recommendation).** KrimOS as the signature, H1 *"The operating
  system for lending."*, subline *"AI co-workers run the loan. Your policy decides what
  they may do."* The thesis moves to the close, exactly as the Enterprise Deck ends, and
  stays in the brand line and tab title. A two-line H1 needs a ring fit check at 375/1440.

---

## 6. What must not be lost

- The orb hero choreography: the one big motion moment.
- The refused call. It is the only screen where the governance claim becomes behaviour a
  buyer can watch. Every move above puts it earlier.
- The named architecture. Both reports treat it as the differentiator; they want it
  introduced later, not deleted.
- The research-company feel. Commercial legibility comes from order and plain words, not
  from SaaS phrasing ("go live in days", "dedicated support").

---

## 7. Verification (per CLAUDE.md §6)

Render 375 / 768 / 1440; zero console errors; `design-critic` and `content-critic` to SHIP;
`claim-floor-voice-critic` on every promoted line; no horizontal overflow; reduced motion
respected (never branch framer `initial` on `useReducedMotion`).

---

## 8. Reviewed detail (2026-09-23) — copy, figures, design

Panel: copy lead, impact-figures specialist, design lead. Three of my earlier calls changed.

### 8.1 The figures (specialist's ruling overrides the design lead's placeholder set)

Three figures, not four: four forces the numerals down a size and the row becomes a KPI
strip. But NOT the three currently on /lending — see the red flags below.

| Rank | Numeral | Label | Baseline | Canon line |
|---|---|---|---|---|
| 1 (leads) | `60%` | of files clear every policy check with no manual touch | from 5–10% today | Underwriting |
| 2 | `1.8×` | the volume, with the same team | 7.7 → 4.2 staff per 1,000 live loans | Operating model |
| 3 | `95%` | of accounts 1–90 days late receive three or more compliant contacts | from 58% | Collections |

Reserves: `Under 30 min` (KYC, from two to four days); `1% → every action` (screened before
execution); `2 in 3` (servicing contacts resolved with no human touch).

`60%` leads because it changes the shape of the operation rather than one corner of it, and
because a buyer can check it by running last month's files through and counting.

**Caption, inside the shell:** *Modelled on a mid-sized lender's book at full deployment. In
the 30-day proof of value, every number is measured against your own baseline.*

**Red flags — fix on /lending (`LendingBody.tsx:60-65`), do not promote:**
- `1–3 pp` roll-rate reduction — **retired by the canon's claim-integrity note by name**, and
  currently shipping. This is a live defect, independent of the restructure.
- `40–70%` of routine requests handled without a human — not traceable; canon says 2 in 3.
- `Minutes, down from days` to audit-ready reporting — drift; canon says same-day detection.
- Rupee totals, eNACH and first-EMI bounce (India rails), sanction-to-disbursal (product-bound),
  roll rate / NPA formation (most derived, not observable in 30 days): all stay off a page
  that renders at five regional URLs.

### 8.2 Copy (recommended set)

**Hero subline** (the only hero change): *The operating system for lending. AI co-workers run
the book, cleared by your policy before they act and on the record after.*

| § | Eyebrow | Headline |
|---|---|---|
| 2 | Origination to recovery | Every stage of the loan, already staffed. |
| 3 | Permission before action | Nothing fires until your rules say yes. |
| 4 | Modelled outcomes | The gains sit in the work your team never gets to. |
| 5 | Inside KrimOS | Now the parts have names. |
| 6 | The world lending model | The book teaches the model that runs it. |
| 7 | Your walls, your rules | It runs where your data already lives. |
| 8 | From pilot to production | Prove it on your own book first. |
| 9 | — | Watch your operations come alive. |

Two corrections applied to the copy lead's draft: §7 "authority is set per co-worker" becomes
role-based approval + versioned policy (the per-co-worker authority claim isn't supported);
§3 step 5 is reworded so it never implies the model retrains itself.

§5 plain tags: Kula, where your teams steer it · Kira, the advisor your customers
hold · Karta, the co-workers doing the work · Kendra, the engine and the gate · Kriya, the
library of allowed actions · Kovida, the lending model underneath.

### 8.3 Design

**§3 — the trace.** One instrument on plain ground, no card grid. Numbered nodes with a rail
whose colour walks the grammar: cyan (proposed) → gold (held) → mint (recorded). The held
branch is lit gold and the untaken branch dimmed to 55%, never red: a hold is a designed
outcome, not an error. The record renders as a mono receipt on a mint left border. One earned
new motion: a single cyan→mint pulse along the rail on view, CSS-authored, disabled under
reduced motion.

**§4 — the proof band.** One glass shell divided into three cells, not three separate cards.
Numerals in the display serif at `clamp(2.75rem, 5.2vw, 4.25rem)`, warm white, with only the
unit suffix in mint. The "Modelled" qualifier lives INSIDE the shell, twice: a gold chip in
the header and the caption on the shell's own footer hairline, so it can never be read apart
from the figures. The 30-day proof of value sits beside it as the band's one accent card.

**The integrations marquee comes off the homepage.** An auto-scrolling wall of ~80 unverified
logos is a banned motion pattern and the wrong credibility trade next to a modelled figure. It
becomes a fixed-height hairline row: "Works with your systems" plus verified names as plain
text. Recognition moves to the foot of §8.

**Rhythm.** Heavy (horizon) → instrument (trace) → typographic (proof) → narrow (stack) →
image (Kovida) → quiet → quiet → air. Two new padding tokens (`--section-y-tight`, `-air`),
and hairlines reinstated in exactly three places — before §4, §7 and §9 — so the page reads as
three acts.

**Craft upgrades:** one `display-4` token to kill the 1.2/1.3/1.35/1.4rem drift and two
permitted tracking values (the mix of six is the loudest amateur tell on the page); one header
ladder and one card ladder; three strict glass tiers with no glass inside glass; a real
`:focus-visible` system sitewide; `auto-rows-fr` + `h-full` baseline locking on every card set,
verified at 768 where wrapping labels expose it.

### 8.4 Gated on owner decisions

- §3's header line currently reads "Krim-Nyāya · 33 validators, three families"
  (`PolicyChecks.tsx:77`). Blocked on the validator-count decision.
- §4's integrations row wording is blocked on what we can say about connectors.

---

## 9. Built (2026-09-23) — the comparison page at /home-v2

The restructure is built as a parallel route so the live homepage is untouched and the two
can be compared directly. Delete `app/home-v2/` and `components/home-v2/` once a decision is
made and the winner is folded into `components/home/HomeBody.tsx`.

**New files:** `app/home-v2/page.tsx` (noindex, absent from the sitemap, unlinked from nav),
`components/home-v2/HomeBodyV2.tsx`, `SafetyTrace.tsx` (§3), `ProofBand.tsx` (§4),
`LifecycleBand.tsx` (§2).

**Shared files touched, defaults unchanged:** `HomeHero` gained optional `subline` /
`sublineDetail` props; `PlatformLayers` gained `compact` plus a `short` line per layer;
`Section` gained a `pad` prop; `globals.css` gained `--section-y-tight` / `--section-y-air`;
`tailwind.config.ts` gained `display-4`. Verified: `/`, `/krimos` and `/lending` render at
the same height as before with no console errors.

**One live bug fixed on the way:** `app/layout.tsx` loaded all three fonts with
`subsets: ['latin']`, so the Navya-Nyāya names (pramāṇa, doṣa, yogyatā) and "Krim-Nyāya"
fell back to a system font mid-word — on the live homepage too. Now `['latin', 'latin-ext']`.

**Measured:** 10,458px at 1440 against the live 12,962 (−19%); 13,611px at 375 against
16,616 (−18%). Zero horizontal overflow at 320/375/768/1440, zero console errors, one h1,
nine h2.

**Critic findings applied:** headline scoped to co-worker actions; the close no longer
implies unattended autonomy; draft-route metadata carries product copy rather than internal
wording; §7's heading no longer duplicates its own first card; the meta-label headline
replaced; Krim names removed from §3 (they belong at §5); "works with your systems" → the
connector-free framing; the untaken branch dims its chrome rather than fading real body copy
below AA; azure dropped as a meaning hue and the off-token step colour replaced; the card
title promoted to the `display-4` token; a canvas well added behind the trace so the orb
stops cutting through it.

**Deliberately not applied:** "approvals are role-based" stays (a prior claim read verified
role-based approval as a real control); the stack's surface/core/foundation tones stay, as
they are the canonical grammar shared with /krimos; the "every loan teaches the next" pill
stays, as it lives in the shared `LifecycleHorizon` used by the live homepage too.

**Still gated on owner decisions:** the validator count (kept off this page entirely), and
what may be said about connectors (this page says only that nothing is torn out).

---

## 10. Reduction pass (2026-09-24) — minimalist and pure

Owner's verdict on §9's build: *"not the highest grade of copy or layout… you've also lost the
beautiful graphics we had for the Kovida and the safe agent harness… make sections minimalist
and pure in their design and copy. You have a bad habit of making it all too dense."*

**The lesson, written down so it holds:** density is a WORD-COUNT problem, never a graphics
problem. Cutting a signature graphic to reduce weight is the wrong trade every time. As the
copy shrinks, the graphic gets MORE room.

**The rule this page now holds to:** one idea per section · ~55 words of prose, hard ceiling
70 (headline, lead and card lines; labels, figures and instrument data excluded) · a centred,
generous composition for any signature graphic.

| Section | Before | After |
|---|---|---|
| §2 lifecycle | two ~30-word side paragraphs | one serif line each |
| §3 safety | three stakes cards + a five-step trace | the harness film, then a three-step trace (propose, check, record); passing checks carry no sentence; receipt 3 rows |
| §4 proof | lead + a paragraph in the offer card | no lead; the figures argue |
| §5 stack | two-sentence lead | one line |
| §6 Kovida | image shoved right of a paragraph | centred 560px flywheel, one line, one link |
| §7 properties | heading + ~20-word body per card | label + one line, one highlighted term each |
| §8 start | a third card grid | a three-node rail |
| §9 close | headline + lead + CTA + sign-off | headline + CTA + sign-off |

**Graphics restored:** `HarnessVideo` anchors §3 with a gold ground glow (so it reads as its
own moment, not a second hero orb) and the Kovida flywheel owns §6. `HarnessVideo` also gained
a `glowTone` prop, an IntersectionObserver pause when off-screen, and a single still frame
under `prefers-reduced-motion` — it previously ran a per-pixel luma-key loop forever, on the
live homepage too.

**Also from the final design pass:** a `well` prop on `Section` sits the backdrop ring behind
card faces in §4/§7/§8; the property cards carry a cyan/mint accent and one highlighted term;
the film widens to 92vw on phones; small text moved onto the `caption` token.

**Deliberately kept against the critic:** the proof-of-value bullets (they are the substance
of the offer) and §2's two-sided band (the borrower/back-office split is the section's point).

**Measured:** 10,403px at 1440 against the live 12,962 (−20%); 11,726px at 375 against 16,616
(−29%) — with two signature graphics added back. Zero overflow at 320/375/768/1440, zero
console errors.

---

## 11. Major review (2026-09-30) — copy craft, and the six-figure grid

Owner's verdict: *"This new homepage is very weak in so many ways… your copy, style, layout, design."* Six lines rejected individually. Panel: copy lead, copy challenger, design lead, benchmark researcher (Stripe, Linear, Anthropic, Vercel, Sierra, Mercury, Cursor).

### The diagnosis, and the standing rules it produced

**The habit:** we narrate the mechanism instead of stating the consequence. In every rejected
line the subject was an abstraction (gains, a refusal, one system, an app), the verb was
stative or passive (sit, is written, feel, backed by), and a qualifying tail carried the
precision, which drains the stress from the end of the sentence where the claim should land.

**Five tests every line on this page must pass:**
1. **Subject** — if it is an abstraction, swap it for a thing in the buyer's world: a call, a file, a case, your team, your policy, a borrower.
2. **Verb** — if it is is/are/sits/feels/enables/provides, or a passive with no actor, replace it with the verb that does the work.
3. **Last word** — if the sentence ends on a modifier or a tail ("and recorded after"), cut the tail.
4. **Duplication** — read eyebrow, heading and standfirst together; if any two carry the same claim, delete one. *No two adjacent elements may make the same claim at different altitudes.*
5. **Spoiler** — if the prose already gives what the graphic reveals, cut the prose back to the setup.

### The impact grid

Six figures in lifecycle order, so the set is an argument rather than a scoreboard:
onboarding `Under 30 min` · underwriting `60%` · servicing `2 in 3` · collections `95%` ·
compliance `100%` (of co-worker actions) · operating model `1.8×`.

One `.glass-peak` shell, faded internal hairlines (`.fig-cell`, never `divide-x`), all values
left-aligned on the cell's text rule, phrase values bottom-aligned in the same fixed slot one
register down, the `Modelled` qualifier as a rail inside the shell on the figures' own rule
(`<figure>`/`<figcaption>`), and the 30-day offer as a full-width rail beneath. New tokens:
`display-figure`, `label-micro`.

### Copy, after both critics

Hero: *AI co-workers run the book. Your policy clears every move they make.* · §2: eyebrow "Who
does the work", no standfirst (it pre-announced the two cards), borrower side *"They ask once.
The advisor answers with the file already open."*, back office *"The queue is worked before you
sit down. Cases arrive built, ready to sign."* · §3: *"What clears, runs. What does not, reaches
a person, with the rule that stopped it."* and, under the trace, *"You can audit the calls that
never happened."* with the record's contents named beneath · §4: *"The same team, a bigger
book."* · §7 cards: label → serif title → body.

**Claim fixes applied:** "however they reach you" (WhatsApp is template-only), "replayable
months later" (no sourced retention window), "Every action" shown unqualified in display type
(now `100%` of co-worker actions), "at full deployment" restored to the qualifier, "per 1,000
live loans" restored, and "the systems you already run" removed (on the never-use list).

### Still open

The hero subline is a deliberate change to owner-locked copy, made at the owner's direction;
it needs an explicit nod before ship. The validator count remains open; **the connector wording is RESOLVED (2026-12-16): "40+ connectors" and all core/LOS/LMS claims removed sitewide, and the marquee cut to real adapters — see the claim-floor note in docs/krim-content.md.** The remaining item
gated.
