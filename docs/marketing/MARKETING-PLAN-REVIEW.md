# Marketing Plan — Critical Review

**24 November 2026 · internal · contains commercial information under MNDA**

A review of `docs/marketing/KRIMOS-MARKETING-PLAN.md` against the company's actual
commercial position, the platform's real state, and the founder's available time.

---

## Executive summary

The plan is well-constructed and mostly wrong, because it was built on a brief that no
longer describes the company. It assumes a pre-customer startup manufacturing proof for a
long tail of mid-size NBFCs. The evidence says Krim is an enterprise vendor with live
deals at serious scale.

**Three findings invalidate the plan's foundation:**

1. The "no customers to name" premise is out of date. There are live enterprise
   engagements, and one is in final scoping.
2. The pricing and target segment don't match the real pipeline. The plan anchors on
   $1,499/month pilots; the live deal is a million borrower contacts a month.
3. The founder-time budget is roughly six times what history shows is available.

**What should happen instead:** stop building a demand-generation machine, and build the
marketing that supports an enterprise motion plus the conversion of existing deals into
public proof. Target five founder-hours a week and ₹30–50k a month, not thirty hours and
₹2.7L.

---

## Finding 1 — The company has customers the plan doesn't know about

### Evidence

`~/Documents/krim-commercial/`, dated 16–17 November 2026:

- `Krim_Belstar_MNDA_2026-11-16` — mutual NDA, prepared
- `Krim_Belstar_Scope_of_Work_2026-11-16` — scope of work
- `Krim_Belstar_Customer_Onboarding_2026-11-16` — onboarding pack
- `Krim_Standard_*_2026-11-16` — the same three as reusable templates

And from 28 October: `Krim_Caprion_Integration_Requirements_2026-10-28`.

The Belstar scope of work reads: voice AI calling for collections, **10 lakh customers
contacted per month**, averaging two answered calls each, across **nine languages**.
Status is pre-signature — most fields are marked "Belstar to confirm", and the closing
line is *"Confirm scope → agree commercials → sign the MSA."*

### Why it changes the plan

The plan spends its energy manufacturing substitutes for proof: teardowns, benchmark
surveys, original research. Those exist to solve a problem Krim may be weeks away from no
longer having.

**The single most valuable marketing action available right now is to get reference,
case-study and logo rights written into the Belstar agreement before it is signed.** At
contract time this costs nothing and is a normal ask, often in exchange for a stated
discount. After signature it is very hard to obtain, and after a successful pilot it is
worth more than any content programme in the plan.

The same applies to Caprion.

### Caveats

- Nothing may be published, named or implied publicly until the agreement is signed *and*
  the client has agreed in writing to be named. The MNDA cuts both ways.
- An anonymised case study ("a large Indian NBFC-MFI, one million monthly contacts") is
  worth most of the value and is usually far easier to agree.
- Do not let this finding leak into public copy early. A deal in scoping is not a
  deployment, and overclaiming here would be the exact failure the claim audits exist to
  prevent.

---

## Finding 2 — Pricing and ICP contradict the real pipeline

The plan's ICP work targets NBFC-Middle Layer and digital-first Base Layer lenders, on the
reasoning that a CRO can sign a $1,499/month pilot from discretionary budget. It builds a
1,200-contacts-a-month outbound machine to reach them.

The actual engagements are enterprise: a large MFI, a million contacts a month, nine
languages, an integration-requirements document, a formal MNDA, and an MSA path.

These are two different companies:

| | The planned business | The actual business |
|---|---|---|
| Deal size | ~$1,499/mo pilots | Enterprise, volume-metered |
| Motion | Inbound + outbound volume | Relationship and referral led |
| Cycle | Weeks | Months, with procurement |
| Marketing's job | Generate demos | Create credibility, de-risk procurement, support a long cycle |
| Blocking asset | A demo offer | A security pack, trust page, references |

**Consequence:** the outbound volume play should be cut, not scaled. At enterprise deal
sizes, five good conversations beat twelve hundred emails, and the time cost of outbound
is the same time the founder needs for the deals already open.

**Pricing risk the plan never models:** at $1,499/month, a pilot that consumes forty hours
of engineering to encode policy and handle data loses money and crowds out enterprise
work. Either price pilots to cover delivery, or cap how many run at once. The plan calls
the pilot "a qualification instrument, not the business" but never counts its cost.

---

## Finding 3 — The time budget is fiction

The plan implies 30+ hours a week of founder marketing: 18 hours demand generation, around
10 hours video, plus content, roundtables and events.

### What the record shows

Over the last twelve weeks:

- Three separate posting plans were built. **None were executed.**
- A pull request correcting false capability claims on the live site has been open since
  late September. It is one commit, five files, and one click to merge. **Still open after
  eight weeks.**
- The live site still says KrimOS "validates every action before it fires" and that an
  operator can "pause any agent in one click" — both ruled out by the internal impact
  study.

This is not a criticism of effort. It is the measured capacity of a founder simultaneously
building a product and closing enterprise deals, and it is the binding constraint on every
plan we write.

**A plan that needs more than about five founder-hours a week will fail the same way the
last three did.** The useful question is not "what should marketing do" but "what are the
five hours worth most".

---

## Smaller defects

| Issue | Why it matters |
|---|---|
| **The teardown offer has a legal problem** | Asking a regulated lender for ten recorded borrower calls is a request for personal data under the DPDP Act, pre-contract. The new MNDA template makes it possible, but it is a legal review, not a low-friction ask. The specialists treated it as frictionless |
| **Cold outbound contradicts the product** | A company whose pitch is "we check before we act" running outbound from purchased mobile data, against DND and UCC norms, hands a journalist or a prospect an easy contradiction |
| **Cost-per-demo figures are invented precision** | ₹600 per demo from LinkedIn assumes 3–4 demos a month from a founder who has not posted in months. Every number in that table is a hypothesis and should carry a kill date |
| **LinkedIn may not reach the buyer** | Indian NBFC risk officers are not heavy LinkedIn users. Our own buyer-persona review concluded a CRO "won't DM a vendor they don't know." LinkedIn likely reaches peers and investors more than buyers |
| **280 hours of content, a video a week** | Not achievable alongside the above. The content list should be cut to six pieces |
| **₹16L of field spend over six months** | Not a small budget. If pre-revenue, this is the first thing to cut |
| **The replay is still a build dependency** | Confirmed in `docs/internal/krimos-deck-vs-build.md`: the shadow runner is a scaffold. Two specialists made it the centrepiece. It cannot be sold until it is built |

---

## What survives

Not everything is wrong. These stand, and several get *more* valuable under the revised
footing:

- **The Decision Replay.** Still the best idea produced. It now has an obvious first
  application: Belstar's own historical data, as a scoping step inside a live deal rather
  than a cold demo prop.
- **The two-register brand fix.** Dark for screen, light for anything a bank prints,
  forwards or projects. Cheap, correct, and it removes a credibility tax in exactly the
  enterprise setting that now matters most.
- **The website conversion fixes.** Analytics are not running at all, there are zero
  conversion events, the insights articles have no call to action, and `/trust` is a dead
  end for the CCO who lands on it. All cheap, all mine to do.
- **`/trust` rewritten for a legal team.** Under an enterprise motion this stops being a
  marketing page and becomes a procurement asset.
- **The regulatory-moment folder.** Genuinely smart preparation, and it survives even if
  the timing slips.
- **The CRO roundtable.** The best use of field money, and the right venue for an
  enterprise buyer.

---

## The revised shape

### Engineering first
The replay path is the highest-leverage build for revenue: it serves Belstar scoping, the
demo, and the sales motion at once. It needs CSV in, a policy encoded as a dated ruleset,
rows scored pass/amber/fail with reasons, and a ledger out. No connectors, no live bureaux,
no trained model.

### The founder's five hours a week
1. One LinkedIn post — drafted by me, edited by you. One, not three.
2. One conversation with someone in the industry that isn't a live deal.

### My work, as discrete jobs
- Merge the claim-fix PR, so the live site stops making claims the impact study rules out
- Turn on analytics and add the four conversion events
- Put a demo call-to-action on every insights article
- Fix `geo-kit.md` and `llms.txt` to current canon
- Rewrite `/trust` for a CCO's legal team
- Build the security and architecture pack the enterprise motion needs

### The deadline that matters
Reference, case-study and logo rights into the Belstar agreement **before signature**.

### Budget
₹30–50k a month. One roundtable a quarter. No sponsorships, no booths, no paid media until
something organic demonstrably works.

---

## Decisions needed

1. **Is Belstar the real shape of the business, or an outlier?** If it's the shape, the
   outbound volume play gets cut entirely and marketing becomes enterprise support.
2. **Can reference rights be negotiated into the Belstar and Caprion agreements?**
3. **What is the real monthly marketing budget?** The plan assumed ₹2.7L. I assumed
   ₹30–50k. Neither is confirmed.
4. **Is the replay path going to be built, and by when?** Marketing sequencing depends on
   the answer.
5. **Confirm five founder-hours a week** as the planning constraint, or give me the real
   number.

---

## One thing to do today

Merge the open pull request. The live site currently makes two claims your own impact
study rules out, on pages the Belstar team may well read during diligence. It is one
click, and it has been one click for eight weeks.
