# Krim's response to RBI's Draft Guidance on Regulatory Principles for Model Risk Management, 2026

**Submitted in response to:** Press Release 2026-2027/528: Draft Guidance on Regulatory Principles for Model Risk Management (24 June 2026)
**Submission deadline:** 24 July 2026
**Submitted by:** [FILL: signatory name], [FILL: title] · [FILL: signatory email]
**Entity:** Krim SSI Labs Private Limited · CIN U62010BR2025PTC080620 · House No. 179, 1st Floor, Lane 2 Ramcharit, Patahi, Bandra, Muzaffarpur 843113, Bihar
**Date:** [FILL: submission date]

---

## Summary of recommendations

| # | Recommendation | Paragraph |
|---|---|---|
| 1 | Confirm that independent validation may be discharged through external, pooled or group-level validators, and that outcome-based validation satisfies it where a model cannot be opened at source | 29, 46, 48, 51 |
| 2 | Specify what a decision record must contain, and put its retention on a legal footing that engages the statutory retention exception | 23–25, 57 |
| 3 | Require deterministic checks before an irreversible customer-facing action, and evidence that oversight is real | 54(1)(ii), 60, 61, 63 |
| 4 | State the minimum obligation that attaches at the lowest risk tier | 7(3), 17–20 |
| 5 | Publish the implementation sequence, with use-restrictions binding from commencement | 3 |

The Overall position below also offers an autonomy taxonomy (A0 to A4), which recommendation 3 uses, and three drafting points: aligning the explainability definition in paragraph 7(2) with the standard applied in paragraph 54(1), calibrating the confidence measures required by paragraph 54(6), and permitting a parent-model and child-use structure in the inventory under paragraphs 21 and 22.

---

## About the respondent

Krim is a safe superintelligence research company, working to build trustworthy, explainable and tractable AI systems for regulated industries.

Our first product, KrimOS, is an all-in-one agent solution for lending services. It deploys AI co-workers across the loan lifecycle, from origination and underwriting through servicing and collections. Every action they propose passes first through Krim-Nyāya, a pre-execution validation gate that tests it against the institution's policy and regulatory constraints before it executes, and leaves an audit trail a supervisor can read.

We build controls of the kind recommendation 3 describes, and so have a commercial interest in it. We would not support any requirement that presumes a particular implementation, including ours.

## Overall position

We support the draft Guidance, and would be concerned to see three of its provisions weakened.

**Accountability that cannot be outsourced (paragraphs 8 and 45).** Holding an entity accountable for the outcomes of all models it uses, however they are sourced, closes the door on transferring risk through procurement. It is the load-bearing provision of the draft.

**Explainability applied where it matters (paragraph 54(1)).** Requiring thresholds that rise with materiality, and prescribing enhanced controls rather than prohibition where full explainability is not achievable, is the framing most likely to survive contact with modern AI systems. It also goes further than the comparable frameworks: SR 26-2 (April 2026, superseding SR 11-7) places generative and agentic AI outside its scope altogether, and the UK's SS1/23, though technology-neutral and applicable to AI models, sets no AI-specific standard.

A drafting note. Paragraph 7(2) defines explainability as a property of the model, while paragraph 54(1)(i) requires that outputs be explainable to the extent required for the business process. Aligning the two would remove any ambiguity about where the threshold applies. The output-level reading is the one our own products are built around, and we raise it in that knowledge.

A second point on the same paragraph. Sub-paragraph (6) requires that variability in outputs, stochastic behaviour and model uncertainty be managed through measures such as confidence scores and probability outputs, which is right. We would suggest adding that those measures be calibrated against realised outcomes and tested periodically. An uncalibrated score is a number the model emits rather than a measure of how often it is correct, and a requirement met by emitting one would not reduce the risk the sub-paragraph is aimed at.

**Autonomy priced as risk (paragraph 52).** Tying an AI model's risk tier to the extent of reliance and the level of autonomy placed on its outputs anticipates the systems now entering lending operations. Because autonomy is a property of a deployment and not of a model, the same model may sit at different levels in different uses. A working taxonomy, which RBI is free to adopt, adapt or discard:

> **A0 Informational.** The output is displayed; no decision attaches to it.
> **A1 Advisory.** A human decides and records the decision.
> **A2 Propose and authorise.** The model proposes an action; a human must positively authorise it before it executes.
> **A3 Execute with veto.** The model executes unless a human intervenes within a defined window.
> **A4 Autonomous.** The model executes; human review is after the fact and on a sample.

Paragraph 22 requires the inventory to record risk tier and intended use. Where one model is deployed at several autonomy levels, an express parent-model and child-use structure would let an entity register it once under paragraph 21 and tier each deployment; without that, tiering by autonomy multiplies inventory entries for no supervisory gain.

Among the entities and fintechs reporting AI use in the survey underlying the FREE-AI Committee report (August 2025), 15% used interpretability tooling, 18% maintained audit logs and 21% monitored for drift. For much of the sector these obligations are not an increment; they are a rebuild.

## Recommendations

### 1. Make independent validation achievable

Paragraph 29 requires all models, including third-party models, to be subject to independent validation by the regulated entity, and paragraph 46(i) applies that to third-party models notwithstanding any vendor certification. Paragraph 7(8) already defines the validator functionally, as independent of model development, ownership or use, which is the right test. Two problems remain.

The first is capacity. The number of people in India who can independently validate a machine-learning model is small relative to the entities that will now need one, and paragraph 29's formulation, "independent validation by the RE", can be read as requiring that capability in-house. The predictable outcome of that reading is a template validation report with a different logo on each entity's copy, which satisfies the obligation and tests nothing. We suggest the Guidance confirm that an entity may discharge paragraph 29 through external, pooled or group-level validators, including a utility operated by an industry body, while remaining accountable for the outcome under paragraph 8.

The second is that some models cannot be opened by the entity required to validate them. Paragraph 51 anticipates this and requires the entity to identify the resulting risks and apply mitigants, such as limiting usage. For most AI procurement that is a workable answer. It is not workable for credit information company scores: they are used in the great majority of credit decisions in this market, cannot practically be limited, and their scorecards are not disclosable to the entities that rely on them. The same difficulty arises with closed foundation models. No contract drafted under paragraph 48 cures it, because the constraint is structural rather than commercial.

We therefore suggest the Guidance state that outcome-based validation satisfies paragraph 46(i) where a model cannot be opened at source: back-testing the third-party output on the entity's own portfolio, benchmarking against an internal challenger, and testing stability, rank-ordering and outcomes across segments. Without it, entities choose between technical non-compliance and dropping a better third-party model for a worse internal one they can document. Expect a good deal of the latter.

Credit information companies are themselves regulated entities under this Guidance, at paragraph 4(xi), so RBI can address this within the same instrument by requiring them to let an entity score its own portfolio through the model on terms it sets. No bilateral contract under paragraph 48 could achieve that. It also indicates what paragraph 48 should require generally: the most valuable disclosure is not a document but test access, which needs no disclosure of weights, source code or training data.

### 2. Specify what a decision record must contain, and on what legal basis it is kept

Paragraph 57 requires enhanced documentation for AI models to enable traceability, reproducibility and auditability, and paragraph 25 requires the grievance redressal mechanism to address grievances arising from consumer-facing models. Both depend on being able to produce the record of an individual decision, months later, to someone who was not there. The recurring failure is not the absence of logs but their non-comparability: nobody can establish which model and policy version produced the decision, so the entity cannot show what the decision was tested against.

We suggest RBI specify the minimum contents of a decision record where a model's output materially affects a customer: the model and policy versions in force, a timestamp, the inputs presented to the model or an immutable reference to them, the checks applied and their outcomes, the output and the action taken, the reason communicated to the customer, and any human override with its author. The record should be committed contemporaneously rather than reconstructed afterwards from application logs, tamper-evident thereafter, and retrievable against a customer identifier within the timelines that apply to the entity's grievance redressal mechanism.

Paragraphs 23 and 24 already set a ten-year inventory retention for decommissioned models and align the documentation period to it. Decision records should carry a stated period on the same footing, and in a form that engages section 8(7) of the Digital Personal Data Protection Act, 2023, which preserves data retained for compliance with law. A decision record holding decision-time inputs is in substance a retained copy of personal data, and entities will receive erasure requests for records they are obliged to keep. Left unstated, every entity will resolve that conflict differently and none can rely cleanly on the exception.

### 3. Require checks to run before an irreversible action, and evidence that oversight is real

Paragraph 54(1)(ii) allows verification of outputs prior to use, but only as a compensating control where full explainability is not achievable. That leaves a gap, and we suggest closing it within 54(1)(ii) itself. A model that *is* explainable attracts no such control, yet may still drive an action against a customer that cannot be undone. Paragraph 60(iii) provides for periodic review, but review examines actions that have already happened.

Where a model at A3 or A4 drives a customer-facing action the entity cannot itself undo, constraints capable of deterministic expression should be evaluated before the action executes. The threshold sits at A3 because below it a human authorises each action in advance and supplies the check; at A3 the veto window may simply lapse, and at A4 there is no human in the path at all. By deterministic constraints we mean permitted contact hours, consent and do-not-call status, sanctioned amounts, board-approved pricing bands, required disclosures and elapsed notice periods.

We do not mean questions of judgement, such as whether a decision is fair or a price appropriate; those are properties of a population of decisions and remain a matter for the fairness assessment paragraph 54(3) already requires. Rather than classify the actions itself, the Guidance should require each entity to record which of its model-driven action types meet this test. Reporting to a credit information company belongs on that list alongside disbursement, rejection communications and formal notices: correction takes weeks and the borrower's access to credit elsewhere is impaired throughout.

A manual maker-checker queue already satisfies this, and nothing here requires automation. The Guidance should, however, say what is expected when the check is unavailable, because left unstated, entities will implement checks that permit the action whenever the check cannot run, which meets the letter of the requirement and prevents nothing.

Paragraph 61 rightly requires the oversight mechanism to consider automation bias, over-reliance on model outputs and decision fatigue. Those risks are invisible unless oversight is measured, and we suggest paragraphs 60 and 63 call for evidence that oversight is effective, not merely that it exists: override and modification rates, time taken per item, and the outcomes of reviewed against unreviewed actions. A queue that is not measured will pass almost everything while appearing to be a control, and auto-approval on the expiry of a timer should be treated as the absence of one. Such evidence would also catch the likeliest way of gaming the tier: keeping a nominal authorisation step to sit at A2 while the human authorises in name only.

### 4. State the minimum obligation at the lowest risk tier

Paragraphs 17 to 20 already establish risk-based tiering, and paragraph 18 scales validation intensity, approval, monitoring and inventory detail to the tier. We support that structure and are not asking for another one. The gap is at the bottom of it.

Paragraph 7(3) is right that a tool should not escape governance because an entity declines to call it a model, and the spreadsheet illustration is well chosen. Read with paragraph 21, which prohibits use of any model outside the inventory, it means a large population of end-user tools must be inventoried. What the draft does not say is what is then required of them. In the absence of a stated floor, "risk-based" will be read conservatively by internal audit, and the entities least able to absorb the cost will apply near-full treatment to tools that cannot cause material harm. The result is specialist time spent documenting low-consequence spreadsheets rather than the models that can hurt customers.

SR 26-2 handles this by providing that for immaterial models, risk management may consist of identifying them and monitoring the conditions under which they could become material. We suggest a comparable floor: for the lowest tier, a register entry recording owner, purpose, input source, downstream consumer and last review date, with annual attestation by the business owner and sample-based assurance by the model risk function, and validation intensity at the minimum paragraph 18(i) allows. Classification should attach to the use rather than the object, consistent with paragraph 22's requirement to record intended use: the same pricing spreadsheet feeding an internal estimate and feeding a Key Fact Statement are not the same risk.

### 5. Publish the implementation sequence

The draft sets no implementation timeline, which leaves the proportionality principle in paragraph 3 without a mechanism.

Restrictions on *use* should bind from commencement, so higher-autonomy customer-facing deployment does not proceed without the controls the Guidance requires. Obligations to *build* should be sequenced, and the whole schedule published at the outset. A published end-to-end schedule lets an entity fund a multi-year programme in a single board approval; an unpublished one forces annual instalments contingent on announcements not yet made, which is how build programmes stall. Phasing should follow model risk tier combined with entity category rather than size alone, since a smaller entity running an autonomous collections agent carries more model risk than a large bank running scorecards under human review.

## Closing

We would be glad to discuss any of the above further if that would assist.

**Krim SSI Labs Private Limited** · www.krim.ai · [FILL: signatory email]
