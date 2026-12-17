# Krim on LinkedIn — 20-Day Plan (Handoff Pack)

**Self-contained brief. Everything another assistant needs to run, finish or fix this
campaign is in this one file — context, rules, all 20 posts, asset list and live blockers.**

Prepared 8 September 2026 · Campaign runs Tue 1 Sep → Sun 20 Sep 2026 · Founder's personal LinkedIn account

---

# 1 · Read this first — the campaign is mid-flight and partly broken

**Today is Tuesday 8 September 2026. The campaign is on Day 8 of 20.** Days 1–7 have passed;
days 8–20 are still ahead.

### The blocker: five articles the plan links to are live 404s

Ten of the twenty days carry a link to an article on krim.ai. **Five of those articles do not
exist on the live site.** Verified by HTTP request on 8 Sep 2026:

| Article slug | Live status | Day that links to it |
|---|---|---|
| `anatomy-of-a-validated-action` | **404** | Day 6 — already passed |
| `five-questions-for-your-automation-vendor` | **404** | Day 7 — already passed |
| `the-autonomy-dial` | **404** | Day 15 — still ahead |
| `meaningful-human-oversight` | **404** | Day 16 — still ahead |
| `lending-ai-compounds` | **404** | Day 20 — still ahead |

**What happened.** The five pieces were drafted and their page files exist in the repo at
`app/insights/<slug>/`, but they were **never committed**. Their listings *were* committed and
pushed to production, so the live index showed five cards leading to 404s. Commit `c61338c`
("Hotfix: remove 5 insights listings whose pages were never committed") stripped the listings
to stop the bleeding. The drafts are still sitting untracked in the working tree.

**What to do, in order:**
1. Review the five untracked drafts in `app/insights/<slug>/` for quality and claim accuracy.
2. Commit the **page files and their `_posts.ts` listings together** — never the listing alone.
3. Deploy to production and re-check each URL returns 200 before any post points at it.
4. Days 15, 16 and 20 are recoverable if this is done before 15 Sep. **Days 6 and 7 already
   went out (or were skipped) with dead links** — if they were posted, edit the first comment
   to point at a live piece instead.

Every other article link in this plan was verified live (HTTP 200) on 8 Sep 2026.

### Second issue: Day 14's attachment is out of date

Day 14 is a PDF document post of "the KrimOS Brief". That Brief has since been superseded by a
new, stronger **KrimOS Four-Pager** (cover · the whole loan, end to end · what changes, with
impact figures · the close). Use the Four-Pager for Day 14. Ask the account owner for the file.

---

# 2 · Context you need about the company

- **The company is "Krim"** — never "Krim AI", anywhere, in any post.
- **The product is "KrimOS"**, described as the *"Agent Operating System for Safe Automation of
  Lending Operations."* This descriptor is locked wording; do not paraphrase it.
- **What it does, in one line:** it runs the routine work of lending, checks every action before
  it happens, and learns from every loan.
- **The wedge — the single idea the whole campaign returns to:** every action passes a
  **validation gate** before it executes, returning **pass, amber or fail** with the reason
  recorded. Pass proceeds. Amber waits for a person. Fail is blocked and documented. Competitors
  can show AI *acting*; Krim shows the gate *stopping* it.
- **Brand line (locked):** "Sovereign Superintelligence, for Safe Automation."
- **Offices:** Bangalore · Patna · New York.
- **Audience:** CXOs at Indian lenders — NBFCs, microfinance institutions, banks. Chief Risk
  Officers, Chief Lending Officers, heads of collections, credit ops and compliance.

### Claim rules — these are hard limits

- **Never state a number of AI agents / "co-workers".** Describe breadth qualitatively
  ("a specialist for every part of the lending lifecycle"). Two different counts have been
  published in error before; the rule now is no count at all.
- **Language claim:** "50+ global languages, including 13+ Indian." Never "50+ Indian languages."
- **Safe to state:** 500+ compliance-encoded actions · 40+ connectors · NVIDIA Inception member ·
  DPIIT Startup India · incubated by STPI.
- **Do not claim** specific customers, deployments, or measured client results — there are none
  to cite publicly. Impact figures are *modelled*, and if any are used they must be labelled as
  modelled on a mid-sized NBFC archetype.
- **Sovereignty, stated correctly:** raw data stays in the client's environment and jurisdiction;
  deployment is on-premise, hybrid, or managed inside their boundary. Do **not** write the
  absolute "your data never leaves" — the managed option contradicts it. Cross-lender learning
  is anonymised-and-aggregated only, and should be framed as opt-in, never as automatic.

### Voice rules — how the posts must read

- Written as **one founder speaking**, not a brand account. Plain, direct, confident.
- **Banned:** the "X, not Y" antithesis flip used as a template ("co-workers, not chatbots") —
  fine once, a tell when every line does it. **Count-narration** ("Five roles do this…",
  "Three things changed") — if removing the number loses no information, cut it.
  **Em-dash as default connector** — a professional uses far fewer than AI does.
- **Openers must be self-contained.** A cold reader scrolling must understand the first line
  without any prior post.
- **Closers must give the reader something** — a benefit, a question, a decision — never a
  restatement of the post above it.
- No hype vocabulary ("revolutionary", "seamless", "truly"). No emoji.

---

# 3 · The operating rules for the run

- **Post 8:30–9:30am IST.** Judge the series at day 14, not day 6.
- **Links always go in the first comment**, never in the post body — LinkedIn suppresses reach on
  posts with external links.
- **No hashtags**, or a maximum of two niche ones. They no longer drive reach.
- **Tag the Krim company page** only on days 7, 14 and 18 (the days carrying company assets).
- **Reply to every comment within the hour.** Between posts, comment on 5–10 ICP posts weekly —
  distribution is earned in other people's threads.
- **Three spines the series returns to:** *proof before action* (days 1, 6, 10, 15, 17),
  *evidence by construction* (days 2, 3, 5, 9, 19), *your whole operation on your terms*
  (days 4, 8, 11, 12, 16).
- **Format mix:** ten article days (the post exists to sell the piece) and ten text days (the
  article rides in the first comment as a footer). Weekends in this window are days 5–6, 12–13
  and 19–20, so the scene-setting posts and long-read re-shares sit there. The direct ask lands
  on **Thursday 17 September**, the highest-attention day of the run.

---

# 4 · The twenty posts

Post body is inside the code block. The line beneath it is the first comment, posted separately.

## Week one — the gate, the harness, the record

### Day 1 · Tue 1 Sep — The gate *(text)*

```
Agents are easy now. That should worry you.

Plenty of systems can act on your book. Very few can show you what checked the action first.

In KrimOS, every action passes a validation gate before it executes: pass, amber or fail, with the reason recorded. Pass proceeds. Amber waits for a person. Fail is blocked and documented.

If you're evaluating agentic automation for lending, start with one question: what stands between the model and the borrower?
```

*First comment →* `/insights/the-automation-gap`
```
The longer version of this argument — why AI stopped at the compliance ceiling in regulated work, and what gets it past — is here:

https://www.krim.ai/insights/the-automation-gap
```

### Day 2 · Wed 2 Sep — Nothing reconstructed *(text + amber-verdict image)*

```
Audit season, two kinds of vendor.

One says: give us a week, we'll pull the logs together.

The other hands you the record: every action, its verdict, its reason, time-stamped from the moment it executed. Nothing assembled after the fact, because it was never separate from the work.

KrimOS is built the second way. The audit trail is just how the system runs.
```

*First comment →* `/insights/explain-the-decision-not-the-model`
```
Related, and the piece people argue with most: regulators never asked you to open the black box. They asked you to explain the decision.

https://www.krim.ai/insights/explain-the-decision-not-the-model
```

### Day 3 · Thu 3 Sep — The harness *(ARTICLE DAY)*

```
The industry is busy building agents. The hard part is everything around them.

What checks an action before it runs. What catches a model that's confidently wrong. What a supervisor sees, and how fast they can stop it. That layer has a name: the harness. It decides whether AI stays in pilot or goes to work.

I wrote up how we think about it at Krim. Link in the comments.
```

*First comment →* `/insights/the-agent-isnt-the-hard-part`
```
https://www.krim.ai/insights/the-agent-isnt-the-hard-part
```

### Day 4 · Fri 4 Sep — The whole loan *(text + lifecycle rail image)*

```
Lending automation dies at the handoff.

A dialler automates collections. A document tool automates intake. Then the loan moves, and the automation ends at every handoff.

KrimOS runs the whole loan: acquisition, origination, underwriting support, disbursement, servicing, collections, closure. One system, one record, no gaps between stages.

Most vendors automate a stage. The lifecycle is where the value is.
```

*First comment →* `/insights/the-model-that-learns-the-whole-operation`
```
Why this matters beyond coverage: a stack that forgets the loan at every handoff can never build the intelligence your operation should be accumulating.

https://www.krim.ai/insights/the-model-that-learns-the-whole-operation
```

### Day 5 · Sat 5 Sep — The confession *(ARTICLE DAY — weekend long read)*

```
If your audit trail is assembled after the question arrives, it's a reconstruction. And reconstructions have gaps.

The alternative is a record produced while the work happens, by construction. We wrote about why that difference decides whether AI survives an inspection. Full piece in the first comment.
```

*First comment →* `/insights/audit-after-the-fact-is-a-confession` + `/insights/the-cost-of-being-wrong`
```
https://www.krim.ai/insights/audit-after-the-fact-is-a-confession

Its companion piece, on why the arithmetic is unforgiving: one non-compliant action can't be unmade, and the exposure scales with every automated touch. https://www.krim.ai/insights/the-cost-of-being-wrong
```

### Day 6 · Sun 6 Sep — Amber *(ARTICLE DAY — new piece)*

```
The most important verdict in KrimOS isn't pass or fail. It's amber.

Amber means the system isn't sure, so the action waits for a person, with the reason attached. Your team sees exactly the cases that need judgment. The rest keeps moving.

What a system does when it's uncertain tells you whether it was built for lending. We took one ordinary action and walked it through the gate, step by step — the piece is in the comments.
```

*First comment →* `/insights/anatomy-of-a-validated-action` **(NEW — publish 4 Sep)**
```
https://www.krim.ai/insights/anatomy-of-a-validated-action
```

## Week two — evidence, the regulator, your perimeter

### Day 7 · Mon 7 Sep — The vendor test *(carousel, 7 slides · tag Krim page)*

```
Five questions for any agentic-automation vendor.

We built KrimOS to answer these on day one. If you're evaluating anyone, including us, ask them. The slides have the questions, and what a good answer sounds like.
```

*Slides: 1 title "Five questions for your automation vendor" · 2 "What checks an action before it executes?" (good answer: a gate, a verdict, a recorded reason) · 3 "What happens when the model is uncertain?" (it waits for a person, reason attached) · 4 "Show me the audit trail for one decision." (produced at execution, never reconstructed) · 5 "Where does our data live?" (inside your boundary: on-premise, hybrid, or in-jurisdiction) · 6 "How much of the lifecycle do you cover?" (the whole loan) · 7 "Five questions beat five demos. krim.ai"*

*First comment →* `/insights/five-questions-for-your-automation-vendor` **(NEW — publish 5 Sep)**
```
The written version, with what a weak answer sounds like on each one:

https://www.krim.ai/insights/five-questions-for-your-automation-vendor
```

### Day 8 · Tue 8 Sep — Sovereignty *(ARTICLE DAY)*

```
"Where does our data go?" is the correct first question. Ask it before the demo.

KrimOS runs inside your boundary: fully on-premise, hybrid with your data in-house, or managed in a sovereign region inside your jurisdiction. Nothing crosses without your decision.

If a vendor's answer starts with "our cloud", you already have your answer. Why we think perimeter is architecture and not a deployment option — in the comments.
```

*First comment →* `/insights/sovereignty-is-not-optional` + `/insights/the-eu-ai-act-high-risk-clock`
```
https://www.krim.ai/insights/sovereignty-is-not-optional

And for anyone lending into Europe, the obligations arriving alongside it: https://www.krim.ai/insights/the-eu-ai-act-high-risk-clock
```

### Day 9 · Wed 9 Sep — The regulator wrote the spec *(text + RBI image)*

```
RBI's draft model-risk guidance reads like a spec sheet for what lending AI should produce.

Registered models. Validation on your own portfolio. Decisions explained to the customer. Humans in command, with an off-switch. An audit trail an examiner can read.

We recognised the list. KrimOS was built on those principles, so the evidence the draft asks for closely matches what the system already produces.
```

*First comment →* `/insights/rbi-model-risk-management-2026-ai-lending`
```
Our full read of the draft — what it asks for, clause by clause, and how far the industry is from it:

https://www.krim.ai/insights/rbi-model-risk-management-2026-ai-lending
```

### Day 10 · Thu 10 Sep — The unvalidatable model *(ARTICLE DAY)*

```
You can't validate a model you can't inspect. That's the uncomfortable part of the RBI's draft for anyone running black-box AI in lending.

And the model Indian lending leans on hardest is one nobody using it can validate. We wrote a close read: what the draft asks for, what it means for models you buy rather than build, and where this has to end up. Full piece in the first comment.
```

*First comment →* `/insights/the-model-nobody-can-validate`
```
https://www.krim.ai/insights/the-model-nobody-can-validate
```

### Day 11 · Fri 11 Sep — Learns your book *(text)*

```
A generic model has never seen your loan book.

KrimOS tunes on your institution's own recorded outcomes: which strategies cured, where files stalled, where stress surfaced early. Raw data never leaves your environment; where lenders choose to share, only anonymised patterns move.

Over time that becomes the asset you can't buy off a shelf: a model trained on outcomes only you own.
```

*First comment →* `/insights/the-world-model-moment`
```
The bigger idea underneath this: AI's frontier is moving from predicting the next word to predicting the next state of a world. A lending operation is a world too.

https://www.krim.ai/insights/the-world-model-moment
```

### Day 12 · Sat 12 Sep — Languages *(text + dual-language image — weekend scene)*

```
A borrower answers the phone in the language she thinks in. The conversation that follows decides whether the account cures.

KrimOS speaks 50+ languages, including 13+ Indian. Same rules, same record, whichever language the borrower picks.

The languages your centre can't staff are accounts you're not collecting.
```

*First comment →* `/insights/the-credit-gap-is-an-operations-problem`
```
This is a smaller version of a much bigger problem — billions stay underserved because the cost of operating lending compliantly at scale is prohibitive, not because the risk can't be priced:

https://www.krim.ai/insights/the-credit-gap-is-an-operations-problem
```

### Day 13 · Sun 13 Sep — Sequences win *(ARTICLE DAY — weekend long read)*

```
Recovery runs on sequence: the right channel, the right moment, the right offer, in the right order, inside the rules.

Sequences are exactly what machines hold better than queues of people. We wrote about what that means for recovery. The article is in the first comment.
```

*First comment →* `/insights/collections-is-a-sequence-problem`
```
https://www.krim.ai/insights/collections-is-a-sequence-problem
```

## Week three — autonomy, people, the ask

### Day 14 · Mon 14 Sep — The Brief *(PDF document post: KrimOS Brief · tag Krim page)*

```
The whole argument, four pages.

What KrimOS is, what changes when you adopt it, the lifecycle it covers, and what a working session looks like: one real workflow, run through the validation gate in front of you, on sample data.

If page four reads like your operation, book the session.
```

*First comment →* `krim.ai`
```
Everything above, and the writing behind it: https://www.krim.ai
```

### Day 15 · Tue 15 Sep — The autonomy dial *(ARTICLE DAY — new piece)*

```
Autonomy in KrimOS is a dial, per workflow.

Start supervised: every action reviewed. Loosen as the evidence builds: routine actions run alone, edge cases still wait for a person. Tighten instantly when you want to.

Your risk appetite sets the dial. The gate holds either way. We wrote up how a workflow actually earns its way up the dial — in the comments.
```

*First comment →* `/insights/the-autonomy-dial` **(NEW — publish 13 Sep)**
```
https://www.krim.ai/insights/the-autonomy-dial
```

### Day 16 · Wed 16 Sep — Humans included *(ARTICLE DAY — new piece · text + one-desktop image)*

```
Your people keep the judgment calls. Their tools should act like it.

KrimOS runs the human contact centre alongside the AI one: one desktop, AI-assisted calling, supervisors seeing both in one place.

The AI takes the volume. Your people take the judgment work. What that actually looks like on a floor — in the comments.
```

*First comment →* `/insights/meaningful-human-oversight` **(NEW — publish 15 Sep)**
```
https://www.krim.ai/insights/meaningful-human-oversight
```

### Day 17 · Thu 17 Sep — The ask *(text — the highest-attention day of the run)*

```
Bring us your hardest workflow.

A working session takes a morning. We run your workflow through the validation gate live, on sample data: every verdict, every reason, every record. None of your data is needed.

If the gate impresses your risk team, we go from there. krim.ai/contact.
```

*First comment →* `/contact` + `/insights/your-compliance-team-is-right`
```
https://www.krim.ai/contact

And for the risk team who'll be in the room: they're not the obstacle. They're the only people asking the right question. https://www.krim.ai/insights/your-compliance-team-is-right
```

### Day 18 · Fri 18 Sep — Agent Studio *(carousel, 6 slides · tag Krim page)*

```
Your next AI co-worker doesn't need an engineering ticket.

Agent Studio is where your team builds one: persona, voice, workflow, limits, in plain language. It ships governed by default, because everything it does still clears the gate.

The slides show how a co-worker comes together.
```

*Slides: 1 "Build a co-worker, no code" · 2 Persona (tone, manner, escalation) · 3 Voice (how it sounds, the languages it speaks) · 4 Workflow (steps, branches, checks) · 5 Limits (how far it acts alone) · 6 "Everything it does clears the gate. krim.ai"*

*First comment →* `/krimos/karta`
```
The co-workers already built, and what each one does: https://www.krim.ai/krimos/karta
```

### Day 19 · Sat 19 Sep — Numbers we stand behind *(text + numbers image — weekend)*

```
Some numbers we can stand behind.

500+ compliance-encoded actions: calling hours, consent, disclosures, encoded once and enforced everywhere. 40+ connectors into core, LOS and LMS. 50+ languages, including 13+ Indian. Recognised by NVIDIA Inception, DPIIT Startup India, and incubated by STPI.

Behind every number, the same idea: automation a regulated lender can actually adopt.
```

*First comment →* `/insights/what-epistemic-ai-means`
```
And the idea itself, at length — why generative AI is trained to be plausible, agentic AI is trained to act, and regulated work has been waiting for a third thing:

https://www.krim.ai/insights/what-epistemic-ai-means
```

### Day 20 · Sun 20 Sep — The cost of waiting *(ARTICLE DAY — new piece · closes the series)*

```
Twenty days ago I asked what stands between the model and the borrower. Here's why the answer is worth having sooner rather than later.

Waiting on lending automation has a cost that compounds. Volumes grow, teams don't, and every quarter the queue gets longer. The lenders that move first get the compounding: a model tuning on their own outcomes, workflows earning autonomy, a record that's audit-ready from day one.

Start now, and next year the model already knows your book. If you want to see the gate run on your own hardest workflow, the door is still open: krim.ai/contact.
```

*First comment →* `/insights/lending-ai-compounds` **(NEW — publish 18 Sep)**
```
https://www.krim.ai/insights/lending-ai-compounds

And the full twenty days of argument, in longer form: https://www.krim.ai/insights
```

---

# 5 · Article map, with live status as of 8 Sep 2026

| Day | Date | Article linked | Role | Live? |
|---|---|---|---|---|
| 1 | Tue 1 Sep | the-automation-gap | footer | 200 |
| 2 | Wed 2 Sep | explain-the-decision-not-the-model | footer | 200 |
| 3 | Thu 3 Sep | the-agent-isnt-the-hard-part | article day | 200 |
| 4 | Fri 4 Sep | the-model-that-learns-the-whole-operation | footer | 200 |
| 5 | Sat 5 Sep | audit-after-the-fact-is-a-confession · the-cost-of-being-wrong | article day | 200 |
| 6 | Sun 6 Sep | anatomy-of-a-validated-action | article day | **404 — not published** |
| 7 | Mon 7 Sep | five-questions-for-your-automation-vendor | article day | **404 — not published** |
| 8 | Tue 8 Sep | sovereignty-is-not-optional · the-eu-ai-act-high-risk-clock | article day | 200 |
| 9 | Wed 9 Sep | rbi-model-risk-management-2026-ai-lending | footer | 200 |
| 10 | Thu 10 Sep | the-model-nobody-can-validate | article day | 200 |
| 11 | Fri 11 Sep | the-world-model-moment | footer | 200 |
| 12 | Sat 12 Sep | the-credit-gap-is-an-operations-problem | footer | 200 |
| 13 | Sun 13 Sep | collections-is-a-sequence-problem | article day | 200 |
| 14 | Mon 14 Sep | *(PDF document post)* | document | use the **Four-Pager**, not the Brief |
| 15 | Tue 15 Sep | the-autonomy-dial | article day | **404 — must publish first** |
| 16 | Wed 16 Sep | meaningful-human-oversight | article day | **404 — must publish first** |
| 17 | Thu 17 Sep | /contact · your-compliance-team-is-right | the ask | 200 |
| 18 | Fri 18 Sep | /krimos/karta | product page | 200 |
| 19 | Sat 19 Sep | what-epistemic-ai-means | footer | 200 |
| 20 | Sun 20 Sep | lending-ai-compounds | article day | **404 — must publish first** |

All URLs take the form `https://www.krim.ai/insights/<slug>`.

**Three articles were deliberately not re-dated**, because moving them would make the copy wrong
rather than just the date: `the-eu-ai-act-high-risk-clock` (pegged to the 2 Aug 2026 phase-in),
`the-world-model-moment` (calls a specific model "the newest arrival"), and the RBI pieces
(written against a live consultation).

---

# 6 · Assets still to produce

None of these exist yet. Days 1–7 ran without them; days 9 onward still need them.

| # | Asset | For | Spec |
|---|---|---|---|
| 1 | Amber-verdict card | Day 2 (reusable) | One amber verdict with its recorded reason — the whole company in one image |
| 2 | Lifecycle rail image | Day 4 | 4:5 crop of the seven-stage loan rail |
| 3 | "Five questions" carousel | Day 7 | 7 slides, 1080×1350 |
| 4 | RBI asks/answers image | Day 9 | The draft's requirements beside what the system produces |
| 5 | Dual-language conversation frame | Day 12 | Same exchange, two scripts |
| 6 | Human + AI one-desktop image | Day 16 | Both contact centres on one screen |
| 7 | Agent Studio carousel | Day 18 | 6 slides |
| 8 | Numbers card | Day 19 | 500+ actions · 40+ connectors · 50+ languages · the three recognitions |

Design system for all assets: dark indigo `#1A1E47` ground, panels `#202557`, mint `#00FF87` for
emphasis, gold `#C8973B` for numerals and labels, Playfair Display 700 for headlines, Inter for
body. Minimum 30pt body text on carousels.

Day 14 needs no new asset — it posts the existing four-page PDF natively.

---

# 7 · Open items for the account owner

1. **Publish the five articles** (section 1) — this is the only thing blocking days 15, 16 and 20.
2. **Days 6 and 7** — confirm whether they were posted with dead links, and repair the first
   comments if so.
3. **Day 14** — supply the KrimOS Four-Pager PDF in place of the older Brief.
4. **Day 9 wording** — the RBI post says the consultation response was "prepared". If it has since
   been formally submitted, this can become "submitted"; do not make that change unverified.
5. **Assets** — eight graphics and two carousels, per section 6.
