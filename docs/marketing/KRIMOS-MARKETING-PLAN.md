# KrimOS — Marketing Plan

**Built 20 November 2026 from seven specialist reviews** (demand generation, content and
discovery, video, brand, product marketing, India field, marketing ops). Every claim in
here is checked against `docs/POSITIONING.md`, `docs/krim-content.md`,
`docs/internal/krimos-deck-vs-build.md` and the repo itself.

**The single goal: booked demos with qualified lenders.** Every section below is judged
on that, and nothing else.

---

## 1. The strategic spine

Krim sells **KrimOS, the operating system for lending operations**. AI co-workers do the
work across origination, underwriting support, servicing, collections and disputes. A
validation gate checks every outbound contact and every money-moving instruction before
it fires: pass, amber or fail, with the reason written to an append-only ledger.

The wedge is **provable**, not agentic. Everyone else is selling autonomy. Krim sells the
brake, and the brake is what gets an AI project past a risk committee.

**Three facts shape the whole plan:**

1. **There are no customers to name.** So the marketing has to make *artefacts* the
   evidence: a ledger export, a policy diff, a teardown of their own calls, a replay of
   their own decisions. An artefact a buyer can inspect beats a logo wall they can't verify.
2. **There are no connectors to a lender's core, LOS or LMS, and external integrations run
   on mocks.** This is usually treated as a weakness to hide. It is the opposite: it means
   a lender can get value in week one without an IT project. *You don't need to connect
   anything to find out what your policy actually permits.*
3. **The buying universe is tiny** — roughly 3,000 relevant executives in India plus a few
   thousand in the US and UK. That rules out every volume channel and rules in precision:
   founder-led LinkedIn, targeted outbound, roundtables, and partners who already sit in
   the room.

---

## 2. Corrections applied

The specialists were good but not infallible. These were caught and fixed before anything
below was written.

| Claim | Reality | Consequence |
|---|---|---|
| "20 published articles" | **15 live.** `_posts.ts` holds 20; five pages are uncommitted drafts on the local branch | The content calendar builds on 15. The five drafts need claim fixes before they publish |
| "250+ validated primitives" | Canon is **500+ across 20+ domains** (superseded June 2026). The platform read says ~350–400 | Use "hundreds of validated primitives" externally; never a precise count that three documents disagree on |
| Shadow replay ready to demo | **The shadow runner is a scaffold** (`krimos-deck-vs-build.md`) | The centrepiece of the whole plan is a build dependency. See §4 |
| India events listed for Sept 2026 | Already past | Every event date needs re-checking for its 2027 edition before money is committed |
| Site analytics running | **Not set.** No `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, zero `plausible()` conversion events | The funnel is currently unmeasurable, and `/privacy` claims Plausible is in use — which is untrue today |
| — | `/api/demo` **requires** a free-text message (route.ts:75) | A textarea wall at peak intent. Make it optional |
| — | Contact form offers **EU** as a region (`_client.tsx:55`) | Contradicts the five-market canon. Remove |
| — | `geo-kit.md` and `llms.txt` are stale: "operating system for banking", "250+ primitives", a Karta count | These files are what AI answer engines read. They are actively teaching models the wrong Krim |

---

## 3. The offer ladder

Three rungs. Each produces the next. This is the heart of the plan.

### Rung 1 — The Collections Call Teardown *(entry, lowest friction)*
They send ten recorded calls or transcripts. Krim returns a two-page annotated audit plus
a six-minute video: where the agent deviated from policy, which lines the gate would have
held, what the ledger would have recorded. Needs nothing from them but an artefact they
already own. **Expect 40–50% of teardowns to convert to a demo** — because a teardown
produces a finding, and a finding produces a meeting.

### Rung 2 — The Decision Replay *(the demo)*
They send 300–500 historical records from one workflow plus their current SOP. Krim
encodes the policy as a dated, versioned ruleset and replays every record through the
gate before the meeting. In 30–45 minutes they see, on their own data: the replay marked
pass/amber/fail with reasons; the amber pile where their own past actions would have been
held; the ledger extract for one disputed case; a live co-worker stopped mid-action by the
gate; and the CSV/SFTP data contract.

**The demo structure** (minute by minute):

| Min | What happens |
|---|---|
| 0–2 | Frame. "Where should it hurt — origination or collections?" Their answer picks the workflow |
| 2–5 | Their lifecycle, their hand-offs. No product yet |
| 5–12 | The work gets done. A co-worker calls, logs, follows up. Let it run long enough to be unremarkable |
| 12–14 | **The deliberate wobble.** Queue an action that shouldn't happen. Say nothing |
| 14–20 | **The gate.** Fail, with its reason. Then amber routing to a human queue. Then the ledger |
| 20–25 | **Shadow replay.** Their last quarter, re-run. "These are the actions a gate would have held" |
| 25–28 | **The honest constraint**, volunteered: no connectors, integrations mocked, CSV/SFTP in |
| 28–30 | Pilot: one workflow, 8 weeks, ~$1,499/month plus usage, success criteria in writing |

Stating the constraint yourself, before they find it, reads as rigour. Discovered later, it
reads as concealment. Never demo Kovida — it is directional.

### Rung 3 — The 8-week pilot
One workflow, one segment, their historical extract. Weeks 1–2 data and policy encoding;
week 3 shadow mode; weeks 4–7 live with autonomy raised per action type; week 8 review.
Success criteria agreed in writing before day one, using their baseline numbers. Week 7
builds the business case with the pilot owner. Credit 50% of pilot fees against a 12-month
contract signed within 30 days.

**The pilot is a qualification instrument, not the business.** Judge the funnel on pilots
that expand, not pilots signed.

---

## 4. Build dependencies — what engineering must ship for marketing to work

This plan has three hard dependencies on the platform. They are listed first because
marketing cannot outrun them.

1. **The replay / dry-run path.** Two specialists independently made this the centrepiece,
   and the platform read says the shadow runner is a scaffold. **Highest-leverage
   engineering work in the company for sales purposes.** It needs: ingest a CSV extract,
   encode a policy as a dated ruleset, score every row pass/amber/fail with reasons, export
   a ledger. It does not need connectors, live bureaux or a trained model.
2. **A sandbox with convincing sample lending data.** Every video, screenshot and demo runs
   on it. Must be labelled *Sandbox · sample data* on screen, always.
3. **A ledger export a compliance team would accept.** The artefact that closes the "no
   customers" objection, because it is evidence they can inspect themselves.

Until (1) exists, lead with Rung 1 teardowns, which need only a transcript and judgement.

---

## 5. Channels, ranked by cost per booked demo

| Rank | Channel | Monthly cost | Expected demos/mo | Cost per demo |
|---|---|---|---|---|
| 1 | **Founder-led LinkedIn** — 3–4 posts/week, daily comments on lender-exec posts, DMs not CTAs | ₹2,000 | 3–4 | **~₹600** |
| 2 | **CRO roundtables** — 12 seats, independent chair, Krim presents nothing | ₹1.1L/event | 2–3/event | **~₹40,000** |
| 3 | **Outbound** — 1,200 contacts/mo, teardown as the ask | ₹25,000 | 6–8 | **~₹3,500** |
| 4 | **Partnerships** — LOS/LMS vendors, collections agencies, Big-4 risk practices, bureaus | time only | 2–4 from month 3 | **~₹0 cash** |
| 5 | **Co-hosted webinars** — with a bureau or partner who brings the audience | ₹15,000 | 2–3 | **~₹6,000** |
| 6 | **Associations + speaking** — FIDC, Sa-Dhan tech conclave, DLAI | ₹60,000 | 4–6 | **~₹12,000** |
| 7 | **Community** — comment threads, member WhatsApp groups via introduction | ₹5,000 | 1–2 | **~₹3,000** |
| 8 | **PR** — one story, not a programme | ₹0–40,000 | 0–1 | high, accept it |
| 9 | **LinkedIn ABM** — retargeting a hand-built list only, never broad | ₹50,000 | 1–2 | ~₹30,000 |
| 10 | **Paid search** — test ₹25k for six weeks, kill below target | ₹25,000 | 0–1 | ~₹25,000 |

**Spend 1–6 hard. Treat 9 and 10 as experiments with written kill criteria.**

**Never buy a booth.** NBFC decision-makers don't walk exhibition floors. Buy the
microphone and the hotel lobby instead. Target three speaking slots in six months.

### The roundtable, in detail
Title that fills: *"Before it acts: what RBI's model-risk guidance will require of AI in
lending operations."* Closed door, Chatham House, no recording, 12 seats, weekday evening,
Mumbai then Bengaluru then Delhi NCR. **The chair is not Krim** — an ex-RBI official, a
Big-4 FS-risk partner or a FIDC office-bearer. Krim presents nothing; Louis is a
participant who happens to have built the gate. Demos are offered 1:1 afterwards, only to
people who ask. Cost ~₹1.1L per dinner; 40 hand-written invites, 9–11 show, 2–3 demos.

"Come see our product" fills zero seats. "Help us work out what the regulator will want"
fills twelve.

---

## 6. Content engine

**Architecture.** Four pillars, each with a hub page that ranks and gets cited:
pre-execution validation (the wedge) · regulated AI in lending (demand capture) · lending
operations by function (highest intent) · epistemic AI and Kovida (category authority).

**Build before writing more articles:** a `/glossary` with one anchor per owned term and
`DefinedTerm` schema; an **India AI-lending regulation tracker**, dated and updated monthly
— the single best discovery asset Krim can own; and comparison pages against building
in-house and against generic agent platforms.

**The highest-value pieces**, in order: AI collections compliance under RBI's
recovery-agent rules · the Navya-Nyāya canonical page · the regulation tracker · what a
risk committee asks before approving an AI agent · the pre-execution validation pillar ·
the audit evidence pack · build versus buy for an NBFC · why lending AI pilots never reach
production.

**Discovery, honestly.** No keyword in this market has meaningful volume. Treat Indian
search as credibility confirmation plus regulatory spikes. The winnable territories are
RBI and AI compliance terms, voice-agent compliance, and the category terms Krim defines
(zero competition, pure authority). Don't chase "best AI for lending" — incumbents own it
and losing costs nothing.

**Getting cited by AI answer engines** matters more than ranking here, because that's how
a CRO now researches. In order of leverage: fix `geo-kit.md` and `llms.txt` to current
canon and keep every entity string identical everywhere · one URL per owned term, written
answer-first · a 40–60 word self-contained claim opening every page · FAQ structured data
on every pillar and hub page (only two routes have it today) · short, dated, quotable fact
units with numbers that never vary between pages · third-party corroboration, which no
on-site work can replace. Measure with a fixed 20-prompt panel run monthly across ChatGPT,
Claude, Perplexity and Google, logged in a sheet.

**The repurposing engine.** Nothing is written for one channel. Each article is
commissioned with its derivatives in the brief: three LinkedIn posts dripped over ten
days, an X thread, an eight-slide carousel, a 90-second video script, a newsletter issue,
a sales one-pager. About seven hours per article for nine assets.

**Fix the backlog first.** Several finished articles have never been syndicated anywhere.
That is free pipeline sitting idle, and clearing it beats writing a new one.

**Gate only what does work the reader would otherwise pay for** — a template, a model, a
diligence instrument. Never gate thinking: gated content cannot be cited by an answer
engine. Four worth building: the risk-committee pack, an audit-evidence template, a
lending-ops unit-economics model, and an RBI readiness self-assessment that returns a score.

---

## 7. Video

**The call: LinkedIn-native video is the engine, YouTube is the permanent proof library.**
YouTube's algorithm cannot find 3,000 named executives; LinkedIn can target them by title
and company. But YouTube earns its place for search intent, for a linkable library that
survives an RFP annexe, and for the three people who weren't on the call.

**Formats that matter:** mechanism deep-dives (the conversion asset) · sandbox screen
walkthroughs (replaces the "can I see it?" email) · founder POV at 60–100 seconds (the
LinkedIn workhorse) · regulatory explainers (search and authority) · scenario walkthroughs
on sample data (proof without customers) · **recorded sandbox voice calls in Indian
languages** — the unfair asset, because nothing else in the category sounds like this.

**The strongest concepts:** *"Watch an AI get told no"* — a voice agent mid-sentence, then
a red FAIL card and its reason. *"We let the AI call a borrower. In Marathi."* — four
seconds of raw call audio, no narration. *"Pass. Amber. Fail. And the reason."*
*"Why 'human in the loop' is usually a lie."* And a flagship three-minute explainer.

**Production, one person:** Screen Studio ($89 once) is the biggest quality-per-dollar win
available. Shure MV7+ ($279) because audio is the only hardware viewers consciously
notice. Descript ($24/mo) to edit by transcript. Jitter ($16/mo) for verdict cards and
ledger animations. One shoot day a month, same shirt, six to eight founder POVs in three
hours.

**Where AI video would cheapen this brand — a hard line.** Never a synthetic founder: a
risk officer who spots a fake Louis will conclude the compliance claims are fake too.
Never generated b-roll of offices, borrowers, branches, documents or screens — a
hallucinated bank interior beside the words "validated before it acts" refutes itself.
**Never AI-generated product UI.** Safe: abstract texture and light. Synthetic voice is
acceptable for non-English localisation of explainers, not for arguments Louis never made.

---

## 8. Brand — two registers, one grammar

The strongest existing asset is the colour grammar: cyan proposed, mint validated, gold
exception. It is semantic, so a risk committee can read a diagram before reading a word.

**But dark glassmorphism will cost deals** in four specific places: a near-black one-pager
prints as an ink block, and Indian bank evaluations run on circulated PDFs; a dark card in
a white LinkedIn feed reads "AI startup" to a conservative buyer; hairline detail dies on a
boardroom projector; and Outlook mangles dark email headers.

**The resolution — don't soften the website, formalise a second register:**

| Register | Owns |
|---|---|
| **Instrument** (dark) | Website, product UI, video, article heroes, the orb family |
| **Document** (light) | Decks, one-pagers, case studies, RFP annexures, email, LinkedIn statics and carousels, print, ads |

**Anything a bank will print, forward or project is light. Anything that moves or lives on
krim.ai is dark.** Both use identical accent grammar at the light-theme values, the same
type, the same rhythm. The light theme is already half-built in the repo, so this costs
little and removes a credibility tax.

**Five diagrams do the heavy lifting** across site, deck, video and social: the Gate, the
Lifecycle Ring (light one arc to show pilot scope), the Co-worker (whose action path must
cross a gate glyph), the Ledger Strip (drawn as a record, not a dashboard), and the
Flywheel. Hand-authored SVG in the repo, never a diagram tool, never AI-generated.

**The highest-leverage build: a password-protected `/studio` route** that renders every
asset size from the existing tokens, captured by Playwright. Zero drift, zero cost, and a
week of social becomes editing a JSON file.

**Imagery policy.** Show: abstract renders in the house style, real sandbox capture
watermarked as sample, honest diagrams, founder and team portraits. Never: customers or
anything implying one, stock bankers and handshakes, AI-generated people, fake dashboards,
regulator logos as endorsement, certification badges before certification. **Where a
competitor shows a customer, Krim shows the mechanism** — it's a stronger asset and it's true.

---

## 9. Marketing ops — turn on what's already built

The demo-booking system is **built and complete**: seven API routes, Supabase schema with
RLS, a four-touch drip, Calendly and Resend webhooks, Basic-auth admin, six collateral
PDFs. All fourteen secrets are populated in `.env.local`, so `docs/DEMO-BOOKING.md` is
stale when it says they aren't.

**Four switches left**, none verifiable from the repo: schema actually executed in
Supabase; Resend domain verified with SPF/DKIM/DMARC; both webhooks registered; the same
vars present in Vercel Production. Then smoke-test end to end.

**Conversion fixes, in priority order:**

- **P0 — Put a demo CTA on every insights article.** They end with "keep reading" and
  nothing else. Insights is the founder-led traffic engine and it currently converts zero.
  Largest single lift available.
- **P0 — Enable analytics and fire conversion events.** Nothing is set and there are no
  `plausible()` calls anywhere. Until this is done, every other change is unmeasurable —
  and `/privacy` currently tells visitors Plausible is running, which isn't true.
- **P0 — Capture UTM, referrer and landing page** into a first-touch cookie and new
  columns. Do this before spending anything on LinkedIn.
- **P1 — Cut the required form to four fields.** `message` is required today: a free-text
  wall at the moment of highest intent.
- **P1 — Add a second path for the 90% not ready to buy:** one email-gated asset routed to
  the same table.
- **P1 — Demo CTAs on `/trust`, `/lending`, `/loan-products`.** `/trust` is where a CRO
  lands and it's currently a dead end.

**Lead scoring** 0–100 on role, organisation type, timeline and use case. Tier A (≥70)
gets a personal reply within two business hours and a direct booking link, no drip.

**Sequences to build:** booked confirmation and reminder (cuts no-shows), no-show rebook,
post-demo three-touch, monthly nurture, fortnightly newsletter, re-engagement, and a
**regulatory alert** — the highest-opening email you will ever send.

**Stack:** roughly **$59/month lean** (Plausible, PostHog free, Calendly, Vercel, n8n
self-hosted on a €5 box, Metabase, Dub) rising to ~$333/month with a first hire. Avoid
HubSpot, Zapier, and — emphatically — any person-level visitor de-anonymisation. Selling
trust to regulated lenders while de-anonymising visitors is an unsurvivable contradiction.

**The founder's three weekly numbers:** qualified demo requests · demos held ÷ demos
booked · request-to-booked rate. Everything else is monthly.

**LinkedIn attribution: triangulate, don't solve.** Self-report on the form is the primary
record. Add one short link per post, a first-touch cookie, and a weekly chart of post dates
against demo-request dates. Report it as "LinkedIn-influenced", never "LinkedIn-sourced".

**Privacy.** For KrimOS the lender is Data Fiduciary and Krim is Processor; for krim.ai
marketing data Krim is the Fiduciary. **Krim is not a Consent Manager** and must never say
otherwise. `/trust` currently mentions neither DPDP nor GDPR and should carry both, the
subprocessor list, residency, the no-training-on-client-data commitment and the grievance
route — one page a CCO can forward to legal without asking a question.

---

## 10. The first 90 days

**Days 1–30 — turn it on and make it measurable.**
Verify the four switches, smoke-test a real lead end to end. Enable analytics, add the four
conversion events, capture UTMs. Ship the article CTA across all insights and the `/trust`
and `/lending` CTAs. Fix `geo-kit.md` and `llms.txt` to current canon. Merge the open
article claim-fix PR. Start founder LinkedIn at three posts a week. Build the teardown
template and deliver the first five. Book the chair for roundtable one.
*Done when: one real lead flows form → database → confirmation → admin with its UTM attached.*

**Days 31–60 — the offer ladder runs.**
Cut the form to four fields, ship scoring and the two-hour SLA for tier A. Build booked,
no-show and post-demo sequences. **Roundtable one, Mumbai.** Publish the regulation tracker
and the risk-committee pack. Ship the flagship explainer video and the first three founder
POVs. Open six LOS/LMS partner conversations. Outbound to 300 contacts a week.
*Target: 8–10 booked demos in month two.*

**Days 61–90 — compound.**
Nurture, re-engagement and regulatory-alert sequences live. Roundtable two. First
co-hosted webinar. Launch the practitioner survey — original research is the data point a
company with no customers otherwise lacks, and it's what Indian business desks reliably
cover. Build the `/studio` asset route. First monthly review: cost per qualified demo by
channel, and one decision — double down on content, or start paid.
*Target: 10+ booked demos a month, 1–2 pilots signed, and the founder opening one dashboard
on Monday that shows three numbers.*

---

## 11. Budget

| | Monthly | Annual |
|---|---|---|
| **Lean** — ops $59 + video $114 + content $61 + outbound $407 | **~$640 / ₹57,000** | ~$7,700 |
| **Field** — roundtables, speaking, webinars (6 months) | ~₹2.7L/mo avg | ₹16L / ~$18,200 |
| **Scaled** — adds an SDR, an editor, ABM spend, better tooling | **~$2,900 / ₹2.6L** | ~$35,000 |

One-time: video gear ~$500, the brand kit and `/studio` build, the replay path (engineering).

**What not to cut if the budget halves:** the roundtables and the reserve held for the
regulatory moment. Those are the plan; the rest is support.

---

## 12. The regulatory moment

RBI's final model-risk guidance will land. Everything should be built *before* it
publishes, sitting in a folder: a clause-by-clause readout template keyed to the draft's
structure · a two-page board memo a CRO can take to their risk committee · a gap-assessment
checklist · a pre-drafted op-ed with the conclusion blank · an unpublished webinar page · a
journalist list with a standing offer already made · and Krim's consultation response
published in advance, so there is standing when the final text lands.

Hour 0–24: publish the readout and the delta. Day 2–3: offer comment to five named
journalists with the checklist attached free. Day 4–7: the webinar, co-hosted with a Big-4
partner or an ex-regulator. Day 14–30: two roundtables on the final text, chair pre-booked
now.

The timing is unknown and may slip. Everything above is useful anyway — that's the point
of building it early.

---

## 13. The five risks

1. **The replay doesn't get built**, and the plan's centrepiece stays a slide. Mitigation:
   treat it as the top engineering priority for sales, and lead with teardowns until it exists.
2. **No named customers stalls everything at proof.** Mitigation: recruit three design
   partners with logo and reference rights negotiated *into* the pilot contract, discounted
   explicitly in exchange. Substitute artefact proof meanwhile.
3. **Founder is the entire top of funnel.** Mitigation: cap sales at 18 hours a week, batch
   a month of posts in one four-hour block, templatise the teardown so a contractor can
   prepare 80%, and record an async replay so the offer survives a two-week absence.
4. **Outbound burns the domain.** Mitigation: never send from the apex domain. Three
   separate domains, authenticated, 20 sends a day each, instant pause above 2% bounce.
5. **A cheap pilot attracts buyers who can't survive vendor onboarding.** An IS audit can
   cost more than the pilot earns. Mitigation: qualify on procurement path in the first
   call, prefer segments where a CRO can sign, and price the pilot as fixed scope with a
   named step-up on conversion.

---

## 14. Scoreboard

In order. Everything above the line is a decision input; everything below is noise.

1. Booked demos, by channel
2. Demos held ÷ demos booked
3. Teardowns delivered → demos converted
4. Pilots scoped and signed
5. Gated-asset downloads by role
6. AI-answer citations (the 20-prompt panel)
—
Pageviews. Followers. Impressions. Open rates. Subscriber counts.

**A channel with 800 subscribers that books ten lender demos a quarter is a success.
Fifty thousand subscribers of AI enthusiasts is a cost centre.**
