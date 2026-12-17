# Copy + design — /solutions  (the tangible layer)

*The page for the things a customer or an ops team actually sees: the app, the verification, the phone call. `/krimos` sells the engine; `/loan-products` sells the breadth; this page sells what you could put in front of a person tomorrow. Card-grid rhythm, following the `/krimos` "Who runs it" pattern — mono label, serif title, calm body, a chip row, a `→` link out. Not an architecture dive. Facts per `krim-content.md`; prose original.*

> **CURRENT BUILD (2026-09-21) — the card grid below is superseded, and several of its lines are
> RETIRED as overclaims.** The page is now three full-width tinted glass showcases (`.hue-panel`,
> the house peer-set pattern), alternating sides, each with a large crafted visual: a phone with
> Kira's thread (cyan), a video-verification window (gold), a call card with the pre-dial checks
> (mint, the page's one mint panel). Text column: bar, label, title, body, a "Modelled" stat, link.
>
> Retired, do NOT restore (checked against `docs/internal/krimos-deck-vs-build.md`, the GTM code
> read of 2026-09-21, and the platform's `OutboundCallPolicyGate`):
> - "clears the same gate" / "lands on the same record" — calls and messages have their own gates;
>   Nyāya blocks only agent/copilot paths; the audit spine is fail-open.
> - "every step lands on the audit trail"; "runs on the systems you already have" (no LOS/LMS/
>   telephony connectors exist).
> - "consent" in the pre-dial list — say **opt-in** (channel opt-in is enforced; data-protection
>   consent is captured and advisory).
> - "50+ languages" — voice covers 11 (10 Indian + English); Kira in the app, English and Hindi.
> - WhatsApp / "chat" continuing the conversation — website chat isn't built and AI WhatsApp replies
>   are template-only.
> - Kira moving a due date "inside your plan" — Kira cannot make a payment or change terms; it can
>   read the account, set a reminder, start a hardship request, raise a grievance.
> - The Voice line is scoped to "every outbound call the platform places": the voice AI itself lives
>   in the separate `krim-telephony-api` repo, which no one has checked yet.

**Claim floor for this page:** Kira facts from *Kira (consumer)*; the KYC turnaround from *Proof — impact* (Origination row) and *Sourcing & onboarding* in the lifecycle table; Voice from the *Karta* table (Vox-Out, Vox-In), the 50+ languages fact, and the **MAKE_CALL** worked example. No feature, metric or deployment beyond those. Regulatory acronyms stay out of rendered copy — say the rule in plain words.

---

## 1 · Hero

EYEBROW: WHERE IT MEETS A PERSON
H1: The side of Krim a customer can see.
SUB: The app they hold, the verification they finish in one sitting, the call that clears every rule before it rings.
HIGHLIGHT: `ink` on "can see" in the H1. Leave the sub unlit — it is already doing triage for the three cards below.
PRESENTATION: standard hero rhythm, centred, resting orb behind. No device, no signature graphic here: the page's boldness is spent on the three card visuals below, and the hero should read as a clean claim with air around it. Per HOUSE-STYLE §10 this stays a headline plus one line.

ALT H1 (if the builder wants a warmer register): *Krim, at the point it meets a real person.*

---

## 2 · The surfaces  (SECTION FRAME + ALTERNATING BANDS — the page's centrepiece)

*This is one section: an eyebrow, an H2, one intro line, then the three cards as H3s. Sections 2a–2c below are the card copy.*

EYEBROW: IN THEIR HANDS
H2: Whatever they touch, the same rules hold.
INTRO: An app, a verification, a phone call. Each one runs on the same runtime, clears the same gate before it acts, and lands on the same record.
HIGHLIGHT: mint on "clears the same gate" and "the same record".

PRESENTATION (the grid): three glass cards in the `/krimos` "Who runs it" mould — `glass lume`, mono label, serif title, body, a chip row, a mint `→` link at the foot. Cards **top-align** and share one height (`h-full`, `flex-1` body pushing the link to the bottom); no `justify-center`. On mobile they stack; at `sm` two up; at `lg` three across, or two-up with the Kira card leading if three columns starve the copy. Each card carries **one** static visual in the upper third — see the per-card notes. One mint-accent card at most in the set: let **Voice** carry it, since its proof line is the strongest.

VIDEO NOTE (applies to cards 2a and 2b): no footage exists yet, and the copy is written to stand on its own without any. The visual slot in each card is a **static, stylised mock**, sized to the aspect a recorded clip would later occupy. When real footage arrives it drops into that same slot with **no copy change** — nothing here says "watch below", and nothing depends on motion to make sense.

---

### 2a · Kira  (TEASER ONLY — the full page is `/kira`)

LABEL: KIRA
H3: A customer app that answers back.
COPY: Customers open the app to check a balance, make a payment or ask for help. The advisor they meet there is Kira, and the same conversation follows them out to WhatsApp, chat or a phone call without starting over, in any of 50+ languages.
CHIPS: WhatsApp · Chat · Voice · SMS · Email
LINK: See the full Kira page →  *(href: `/kira`)*
HIGHLIGHT: mint on "Kira"; `ink` on "without starting over".

SCOPE DISCIPLINE: three sentences maximum, and it must not re-tell `/kira`. That page already owns: the app-and-advisor explainer, the one-thread-every-channel trio, acting inside consent and contact windows, the dignified hand-off, and the closing impact. **Do not restate any of them here.** This card's whole job is to make an executive want the link.

PRESENTATION: a small, quiet app mock in glass — a rounded frame, two message bubbles (one customer, one mint-bordered reply), nothing else. Lighter and smaller than the framed mock on `/kira` so the two pages don't read as duplicates; this is a thumbnail of that page, not a second version of it.

---

### 2b · Video KYC

LABEL: VIDEO KYC
H3: Onboarding that finishes in one sitting.
COPY: Identity is verified over video, guided the whole way, while the documents go through the same processing that handles the rest of onboarding. Nothing is accepted until it has cleared the identity rules of the market you lend in, and every step of it lands on the audit trail. Verification that used to run two to four days finishes in under thirty minutes.
CHIPS: Identity · Documents · Consent · Audit trail
LINK: See where onboarding sits in the lifecycle →  *(href: `/lending`)*
HIGHLIGHT: mint on "cleared" and on "under thirty minutes"; `ink` on "in one sitting" if the H3 needs lift.

CLAIM NOTE: "two to four days → under thirty minutes" is the Origination row of the impact table and is the only number this card may carry. It is modelled and measured against the institution's own baseline in the 30-day proof of value — if the builder promotes it to a large `Stat`, carry the site's standard baseline framing beside it, as `/lending` does. Do not invent liveness checks, face matching, ID-card capture or any other step of the flow: what is true and sufficient is that identity verification happens over video, document processing runs underneath it, and the whole thing is validated and recorded like every other action.

PRESENTATION: a static, stylised call frame in glass — a quiet window with a short checklist beside it (identity, document, consent), one step mid-flight in cyan and the ones above it settled to mint. No stock face, no fabricated ID; an abstract silhouette or a softly blurred frame reads better and is honest. If no image asset exists yet, ship clean glass and type per HOUSE-STYLE §7 rather than a placeholder device.

---

### 2c · Voice

LABEL: VOICE
H3: Every call cleared before it rings.
COPY: Vox-Out makes the calls across onboarding, servicing, collections, hardship and retention. Vox-In answers them, settles payment questions and disputes, and hands a hardship case to a person with the whole conversation attached. Nothing dials until consent, calling hours, contact limits and the do-not-call list have cleared, in any of 50+ languages.
CHIPS: Outbound · Inbound · Warm transfer · Transcribed
LINK: Meet the voice co-workers →  *(href: `/krimos/karta`)*
HIGHLIGHT: mint on "cleared" in the H3 and on "Nothing dials until"; `ink` on "Vox-Out" and "Vox-In" so the two names separate at a glance.

OPTIONAL PROOF LINE (only if the card has room and the set still aligns): *Average speed of answer falls from 95 seconds to 12.* Servicing row of the impact table, same baseline framing as above. Use it or the turnaround stat on 2b, not both stacked.

CLAIM NOTE: the pre-dial checks are the MAKE_CALL worked example, said in plain English on purpose. Keep the acronyms out of rendered copy.

PRESENTATION: this card carries the set's mint accent. A calm audio waveform or a call-strip in glass — a thin mint waveform running under a one-line call header, with four small cleared markers along a pre-call rail (consent, hours, limits, do-not-call) settling cyan→mint before the wave begins. Motion optional and tiny: the wave can drift, nothing else. No dialler UI, no fake dashboard, no transcript theatre. This needs no video, now or later.

---

## 3 · Close

H2: Watch it handle a customer, start to finish.
COPY: We will run it on the systems you already have: a customer onboarded, a question answered in the app, a call placed inside every rule.
CTA: Book a demo  *(primary, `/contact`)* · See how it works  *(secondary, `/krimos`)*
HIGHLIGHT: mint on "inside every rule".
PRESENTATION: the site's standard closing `GlassCard`, centred, both CTAs side by side. Nothing new invented for the footer of this page.

---

## Build notes

**Cross-links (recommendation, no copy section needed).**
- **From `/kira` back to here** — add a light return at the foot of that page, near its closing card: *"See it alongside video KYC and voice → Solutions"* (`/solutions`). One line, secondary weight; the Kira page keeps its own close.
- **From `/lending` forward to here** — `/solutions` is the natural next step off the lifecycle section, where a reader has just seen the whole loan and wants to know what it actually looks like. A secondary CTA or an inline link on that section is enough; it does not need a new section.
- Within the Lending pillar the reading order is `/lending` → `/loan-products` → `/solutions`, matching the mega-panel. The three cards here already link out to `/kira`, `/lending` and `/krimos/karta`, so the page is not a dead end.

**Metadata / discovery floor.** Title `Solutions — Krim · Safe Superintelligence`. Description should lead with the same answer-first claim as the hero and name all three surfaces, so the page is quotable: the Kira advisor in your app, video KYC, and inbound and outbound voice, each validated before it acts. BreadcrumbList JSON-LD: Home → Lending → Solutions. Canonical `https://www.krim.ai/solutions`.

**Naming.** "Kira" everywhere (nav, card label, link text) — the old “Krimkar” name retired 2026-10-01; never "Krim AI". "Video KYC" as written. "Voice" is the card; "Vox-Out" and "Vox-In" are the co-workers named inside it.


---

## 6 · Expansion, 2026-10-15 — from three surfaces to eight

Owner decisions taken before building:
- The page stays a **demo menu**: only things a buyer can literally be shown on a
  screen. Not a capability catalogue, and not reorganised by audience. This is
  also the tightest possible claim floor, which is why it was the right call.
- **Supply-chain finance is in**, as a named capability inside this page — the
  same engine, a different flow. Not a second product line, no new route, and it
  does not disturb the lending-only positioning.
- **The studios are shown quietly** — one capability among several, not the
  page's spine.
- **The operator console gets a major band.** It is the largest built surface on
  the platform and a buyer previously could not tell it existed.

### The eight, and what each one is allowed to claim

| Surface | Form | Claim basis |
|---|---|---|
| The borrower app | full band | Self-service web plus native iOS/Android: apply with Kira, pay, schedule, document vault, grievance route. Biometric sign-in, push. Figure: 41% of leads become applications, from 28% |
| Kira | full band | The advisor inside the app and across channels. Figure: 2 in 3 servicing contacts resolved with no human touch |
| Video KYC | full band | Verification on a video call while documents are checked. Figure: under 30 min, from two to four days |
| Voice | full band | Vox-Out and Vox-In. Every outbound call clears calling hours, contact limits, DNC and opt-in. Figure: 12 sec average speed of answer, from 95 |
| The operator console | full band | Credit, collections, contact centre, finance, compliance, risk behind one login; staff land on the copilot. Figure: 1.8× the volume with the same team |
| The studios | compact | Author a co-worker, edit decision rules, scope the knowledge base |
| Supply-chain finance | compact | Invoice approval, vendor onboarding, escrow tracking, settlement |
| Access and audit | compact | Teams, roles, permission matrix, audit log |

### Deliberately NOT on this page
The embeddable **web chat** widget is a design document only, so the channel set
is four (voice, SMS, email, WhatsApp) and never five. **Regulatory returns, the
board pack and vintage/roll-rate reporting** do not exist. **No connector** to a
lender's core, LOS, LMS or telephony exists, so nothing here may imply reading
from or writing to a lender's own systems. **Kovida** is direction, not a shipped
model.

Source of truth for what exists: `KRIMOS_CAPABILITIES_OVERVIEW.md` (the eleven
applications and the page map) checked against
`docs/internal/krimos-deck-vs-build.md` (the strictest read of what is built).
