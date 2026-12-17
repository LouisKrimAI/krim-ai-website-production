# Copy + design — /loan-products  (the lending catalogue)

*Reached from the header's Lending panel, row "Loan Products". Sibling to `/solutions`;
complement to `/lending` (the flagship). Facts per `krim-content.md` §"Solutions — by loan
product"; prose original. Glassmorphism, cyan→mint grammar, no tables in the render.*

> **CURRENT BUILD (2026-09-21) — sections 2 and 3 below are superseded.** They describe the
> first build. The page went through a card grid, a picker-and-sheet, and an index + sticky
> sheet + five-step engine rail before landing here. Lessons that drove each change:
>
> - **The engine rail is gone.** The owner asked what it was for twice, after two redesigns
>   meant to explain it. A graphic that needs defending isn't earning its place.
> - **The page now says how the platform actually configures a product** (verified in
>   `krim-ai-platform`, not inferred from website docs): one `loan_accounts` record with a
>   `productType` for every loan; an asset file for secured products (`home_loan_details`,
>   `gold_loan_details`, `auto_loan_details`); and per-product rules in the validation gate
>   (`krim-nyaya/yogyata-checker.ts` PRODUCT_RULES, run on every action via
>   `validation-orchestrator` from the Kriya executor and the Karta base). Only the
>   CREDIT_CARD, STUDENT_LOAN and AUTO_LOAN rules match real product types; the
>   FIXED_RATE_MORTGAGE key matches none and never fires, so never cite it.
> - **Products trimmed 18 → 13 per region**, cutting the niche and the overlapping.
> - **Shape:** Hero → four big full-width family panels (house peer-set pattern from
>   `components/home/TrustPillars.tsx`: hue rim + corner wash + bar + name; `.fam-*` in
>   globals.css) with products as editorial rows → "The gate knows what each loan can never
>   do" (three `.glass` cards: one account record / its own asset file / what it can never
>   do) → close. Server-rendered, no client island; every product is visible in the HTML.
>
> Rules learned in review, keep them: no figure ever sits on a single loan (impact ranges live
> on /lending#impact); never "validated engine" (reads as model-validation certification);
> never reuse the site idiom "the systems you already run" for KrimOS itself; Global stays
> market-neutral via `GLOBAL_FAMILIES` (geo-routing sends India/US elsewhere); regional
> spelling split, shared UI strings spelling-neutral; label the gate's examples the way the
> market's own list names the product.

**Page job.** A CLO, CRO or Head of Ops arrives asking one question: *does this thing
actually run my book?* The page answers yes, and it earns the yes by showing that it
understands how a gold loan differs from a thirty-year mortgage — without ever implying
Krim has fielded, deployed or measured a single one of them.

**Spine (non-negotiable).**
1. The engine is identical under every product: one Perceive→Reason→Plan→Validate→Act
   sequence, one 33-validator gate, one ledger.
2. Four things are configured per product: the **signal** it underwrites on, the
   **rulebook** that governs it, the **cadence** it services on, and the **cure** path when
   a borrower falls behind.
3. Therefore a new product is a configuration of the runtime you already run.

**Claim floor (hard).** No customer, no deployment, no per-product metric. Every number on
this page comes from the `Proof — impact` table in `krim-content.md`, is quoted at the
*group* level, and carries the modelled/own-baseline frame. Never attach a figure to an
individual product.

**Signature element.** The four family panels: big full-width glass, each in its family's
identity hue (cyan consumer, gold secured, azure business, ice priority/education), and one
mint panel for the validation gate below them. The five-step engine rail that used to be the
signature was REMOVED on 2026-09-21 after the owner asked, twice, what it was for. Do not
bring it back; the gate is now shown concretely instead (see the rebuild note above).
---

## 1 · Hero

EYEBROW: ONE ENGINE, EVERY BOOK

H1: One engine behind every loan you write.

SUB: The same runtime carries a gold loan and a thirty-year mortgage. Only the signal, the rulebook and the rhythm change.

CTA: Book a demo · *secondary:* See how it works →

PRESENTATION: dark, full-bleed, generous. A single luminous rail runs vertically behind the
headline, holding steady while faint product names drift past it and dissolve. Nothing
counts, nothing lists. CTA pair in glass, mint on the primary. Highlight `one engine` in the
H1 with mint; leave the SUB unhighlighted so the first screen breathes.

---

## 2 · The part that never moves

EYEBROW: UNDER EVERY PRODUCT

H2: The engine never changes. The loan always does.

COPY: Every action KrimOS takes follows one sequence. Perceive, reason, plan, validate, act.
Nothing executes until it clears the 33-validator gate, and everything that clears it lands
on one ledger with its reasoning attached. That is as true of a two-wheeler loan as it is of
a working-capital line.

What gets configured per product is narrower than most lenders expect, and it comes down to
four things.

- **SIGNAL.** What the file is underwritten on: a bureau score, a GST filing, a purity
  certificate, a property title.
- **RULEBOOK.** The conduct and disclosure framework governing the product, checked at the
  gate before an action leaves the building.
- **CADENCE.** The rhythm servicing keeps: monthly, weekly, revolving, or scheduled to a
  harvest.
- **CURE.** What happens when a borrower falls behind: hardship and restructuring, a
  repossession route, an auction, a group conversation.

Get those four right and a new product is a configuration of the runtime you already run.

PRESENTATION: the **engine rail** is introduced here at full size. Five nodes reading
Perceive · Reason · Plan · Validate · Act, the Validate node holding a cyan→mint pulse. To
its right, the four configuration chips in glass, mono labels, each one lighting in turn on
scroll. Highlight `33-validator gate` and `one ledger` in mint; the four chip labels in
bright ink. Mobile: rail goes horizontal above the chips, chips stack to a single column.

---

## 3 · From a gold chain to a thirty-year mortgage

EYEBROW: ACROSS THE BOOK

H2: From a gold chain to a thirty-year mortgage.

SUB: Four families of credit, each with its own signal, its own rulebook and its own way of
going wrong. One runtime underneath all of them.

IMPACT FRAME (small, sits under the SUB, mono, `ink-3`): Ranges are modelled on a mid-sized
lender at full deployment. Yours are measured against your own baseline in the 30-day proof
of value, before anything goes live.

PRESENTATION: four families, each opening with a serif line and a short lead paragraph, then
a card set of products. Cards are glass, equal height, **top-aligned** so every product name
shares one baseline in its row. Each card carries the product name, a mono `SIGNAL:` line,
and one sentence of prose. The engine rail persists at the left edge (desktop) or as a thin
sticky bar (mobile), its Validate node pulsing once per family. Four products per row at
1440, two at 768, one at 375. Do **not** render this as a table and do not render 18
identical cards in one flat grid; the family framing is what stops it reading as a catalogue.

---

### 3a · Where speed is the product

LEAD: Unsecured and revolving credit lives or dies on two moments: how fast a good customer
gets a yes, and how carefully a struggling one gets a plan. There is no asset to fall back
on, so the whole product is judgement and speed.

**Personal loan (unsecured)**
SIGNAL: Bureau score, income, existing obligations.
Nothing is pledged, so speed is the product. Sanction runs straight through to disbursal the
same day, and when repayment slips, hardship and restructuring carry the cure.

**Consumer durable / BNPL**
SIGNAL: Point-of-sale data, short repayment tenor.
Small tickets, short tenors, enormous volume. Servicing and collections primitives fire far
more often, over much shorter cycles, than any term book is built for.

**Credit card**
SIGNAL: Revolving-limit behaviour, utilisation, bureau.
A limit is a decision the lender keeps making. Underwriting runs continuously against
behaviour and utilisation, with billing-cycle disclosure rules applied every cycle.

**Loan against securities / mutual funds / FD**
SIGNAL: Real-time, mark-to-market collateral value.
The collateral reprices by the minute. Margin calls and top-up requests fire on market
movement, so there is no fixed EMI schedule to work from.

LIKELY IMPACT: Sanction to disbursal on unsecured personal lending moves from 3–6 days to
same day. In collections, the 1–30 DPD roll rate moves from 32% to 26.5% in the modelled
case.

---

### 3b · Lending against something real

LEAD: The moment an asset is pledged, the work moves. Valuation, title and custody all have
to clear before disbursal, and if the loan sours, recovery follows the asset rather than the
conversation.

**Gold loan**
SIGNAL: Collateral purity and weight certification, LTV.
Purity, weight and loan-to-value are certified before disbursal, and the custody chain is
checked alongside them. Recovery runs an auction path that behaves nothing like unsecured
hardship.

**Two-wheeler loan**
SIGNAL: Asset value, dealer and point-of-sale data.
Volume arrives through the dealer counter, in bursts. Collections carry a
repossession-linked route once a default hardens.

**Car / commercial vehicle loan**
SIGNAL: Asset valuation, usage class (personal or commercial).
Longer tenor, and the usage class changes the work. A commercial vehicle brings usage and
route compliance checks a private car never triggers.

**Home loan / mortgage**
SIGNAL: Property title, valuation, long-tenor income stability.
The longest underwriting cycle in lending, title and legal diligence included. Then a
servicing relationship that runs for years, where early warning and re-engagement do most of
the work.

**Loan against property (LAP)**
SIGNAL: Property valuation, existing encumbrance.
Mortgage-grade title and encumbrance diligence on a shorter clock, with end-use checks
because the money is usually going into a business.

LIKELY IMPACT: Right-party contact moves from 54% to 65%, and the share of 1–90 DPD accounts
receiving three or more compliant contacts moves from 58% to 95%.

---

### 3c · Credit that reads a balance sheet

LEAD: Business lending swaps the consumer bureau for filings, statements and cash-flow
behaviour. Collections change character too: the conversation is commercial, and the rules
that protect a consumer borrower do not apply the same way.

**Business loan (incl. MSME)**
SIGNAL: GST filings, bank statements, cash-flow signals, promoter and entity credit history.
The file is judged on how the business actually trades. Collections follow B2B practice, so
the consumer-hardship playbook is the wrong tool entirely.

**Working capital / cash credit / overdraft**
SIGNAL: Drawing power against receivables and stock, transaction turnover.
Revolving credit has no repayment schedule to monitor. Drawing power is watched
continuously instead, and it moves as the business does.

**Supply-chain finance / invoice discounting**
SIGNAL: Anchor-buyer creditworthiness, invoice and receivable verification.
Creditworthiness sits with the anchor buyer and the invoice as much as with the borrower.
Disbursal is triggered by a verified invoice or a milestone.

**Equipment / machinery finance**
SIGNAL: Asset type, resale value, end-use.
Asset-backed in the way vehicle finance is, with valuation and depreciation schedules
written for the specific class of machine.

LIKELY IMPACT: Document throughput per analyst rises 5–10×, and KYC turnaround drops from
2–4 days to under 30 minutes.

---

### 3d · Lending on a calendar you don't set

LEAD: A harvest, a semester, a hospital admission. These books repay on a rhythm the lender
never chose, and they carry the heaviest conduct obligations in the market. Both of those
have to be designed in from the start.

**Education loan**
SIGNAL: Course and institution, co-applicant income, future earning potential.
Repayment begins after the course ends, so servicing is moratorium-aware from the first day.
Co-applicant and guarantor checks happen up front.

**Agricultural loan / Kisan Credit Card**
SIGNAL: Land holding, crop cycle, seasonal cash flow.
Repayment follows the crop cycle rather than a monthly EMI, and priority-sector reporting
obligations attach to every account.

**Microfinance / joint-liability-group loans**
SIGNAL: Group-liability dynamics, field verification.
Group liability and field verification drive the decision. Repayment runs weekly or
fortnightly, and fair-practices handling is set to the most conservative posture in the
catalogue, for reasons the sector remembers.

**Short-term / express loan (STPL)**
SIGNAL: Minimal-document, existing-customer or thin-file signals.
The same-day path pushed as far as it goes. Minimal documents, the highest frequency and the
smallest tickets in the book.

**Medical / emergency loan**
SIGNAL: Speed-prioritised income and bureau check.
The fast path with a verification step attached, so funds are confirmed against the provider
before they are released.

LIKELY IMPACT: Two in three servicing contacts resolve with no human touch, and every action
is screened before it executes rather than sampled after the fact.

---

## 4 · The law travels with the loan

EYEBROW: THE RULEBOOK

H2: The product sets the checks. The market sets the law.

COPY: A mortgage and a microfinance loan answer to different conduct rules, and both of them
answer to whichever market they are written in. The gate holds the product's rules and the
jurisdiction's rules at the same time, and clears an action against both before it executes.
The market-by-market rulebook is set out on the lending page.

LINK: Compliance by jurisdiction → `/lending#compliance`

PRESENTATION: one slim glass band, deliberately quieter than the sections either side of it.
A single line, the link, and nothing else. **Do not rebuild `JurisdictionTabs` here** and do
not list frameworks; this section exists to hand the reader onward. Highlight `before it
executes` in mint.

---

## 5 · Close

H2: Start with the book that costs you most.

COPY: Choose the product where cost to serve or roll rate hurts hardest, and we will run it
against your own baseline in a 30-day proof of value before anything touches production.

CTA: Book a demo · *secondary:* See how it works →

PRESENTATION: the engine rail resolves one final time, all five nodes lit mint, then settles.
Two CTAs in glass, primary mint. Keep the section short; the page has already made its
argument.

---

## Build notes

- **Naming.** "Loan products" in nav, breadcrumb, `<title>` and H1 context. Never "solutions
  by product" (that name belongs to `/solutions`). Brand is **Krim**, product is **KrimOS**.
- **Title:** `Loan products — Krim · Safe Superintelligence`.
- **Em-dash discipline.** The source table in `krim-content.md` is dense with em-dashes; this
  deck deliberately is not. Keep the rendered page to one or two at most.
- **Card alignment is P0.** Within a family, every card equal height and top-aligned
  (`justify-start`, never `justify-center`), so the product names share one baseline and the
  SIGNAL lines share the next.
- **Highlights.** Mint on validation and proof language (`33-validator gate`, `one ledger`,
  `before it executes`), bright ink on the four configuration labels and the impact figures.
  A few per section. Never rainbow, never on a product name.
- **No per-product numbers, ever.** The LIKELY IMPACT lines are group-level and must keep
  their modelled framing when rendered. If a designer wants a stat inside a product card,
  the answer is no.

## Assumptions made

1. "See how it works" points at `/krimos`. Change if the site's standard secondary CTA
   resolves elsewhere.
2. `/lending` needs an `id="compliance"` anchor on its Compliance-by-jurisdiction section for
   the section-4 link to land correctly.
3. A cross-link to `/solutions` is left out on purpose while that deck is in draft. The
   natural home for it, if wanted, is a third link in section 5.
4. No FAQ or entity-glossary block is specced here. If `geo-kit.md` requires one on every
   route, it belongs after section 4 and should draw only on the facts already on this page.
