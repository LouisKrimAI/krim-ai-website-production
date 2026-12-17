# Primary-source verification — Krim's RBI MRM submission

**Verified 23 July 2026 by direct reading of the draft** (`DRAFTGUIDANCE24062026FF12A4FF7BC84E8887009D5C5365F8BF.pdf`, 16pp, paragraphs 1–64, Chapters I–VI). This supersedes the 6 July verification, which was not done against the full text by the current author.

## A. Citations confirmed correct

| Our claim | Draft text | Verdict |
|---|---|---|
| Para 8 + 45: accountability for all models however sourced | 8: "An RE is accountable for the outcomes of all models used by it, irrespective of whether the models are developed internally, sourced from third-parties, or a combination thereof." 45: same for third-party | ✅ |
| Para 54(1): thresholds rise with materiality | 54(1)(i): "apply higher thresholds for explainability to models which are relied upon for material decision-making or have significant impact on customers" | ✅ |
| Para 54(1)(ii): verification prior to use is a *compensating* control only where full explainability is not achievable | 54(1)(ii): "Where full explainability is not achievable… mechanisms to verify and corroborate model outputs prior to their use" | ✅ **The gap we identify is real** |
| Para 7(2) defines explainability as a property of the *model*; 54(1) applies it to *outputs in the business process* | 7(2): "property of a model to express important factors influencing its results"; 54(1)(i): "outputs are explainable to the extent required for the business process" | ✅ **Genuinely sharp drafting catch** |
| Para 52: risk tier reflects reliance and autonomy | 52: "consider the extent of reliance and the level of autonomy placed on the model outputs" | ✅ |
| Para 3: proportionality | 3: "commensurate with the nature, scale and complexity of their operations, and materiality and risk of the models" | ✅ |
| Para 60(iii): periodic review is after the fact | 60(iii): "periodic review of model outputs and model-driven decisions by humans to identify anomalies" | ✅ |
| Para 7(3) + spreadsheet illustration | Confirmed verbatim, including "irrespective of whether such tools are recognised as models by the RE" | ✅ |
| Para 46: independent validation notwithstanding vendor assurance | 46(i) confirmed | ✅ |
| Para 48: contractual access to minimum technical documentation, audit rights | Confirmed verbatim | ✅ |

## B. ERRORS FOUND — asks that the draft already satisfies

| # | Problem | Draft text we missed | Fix |
|---|---|---|---|
| **1** | **Rec 1 asked RBI to "define independence functionally rather than organisationally."** The draft already does. | **7(8)**: "'Model Validator' means an individual or function, **independent of model development or ownership or use**" | Drop the ask. The real ambiguity is **para 29**'s "independent validation **by the RE**", which reads as requiring in-house capability. Ask RBI to confirm external/pooled/group validation discharges it. |
| **2** | **Rec 1 ignored para 51**, which already addresses non-disclosure by third-party AI providers. RBI would answer "already covered." | **51**: "where the third-party provider does not disclose adequate information… the RE should identify risks… and put in place the necessary mitigants, **such as limiting the usage**" | Engage it directly: "limiting usage" is workable for most procurement but not for CIC scores, which cannot practically be limited. |
| **3** | **Rec 4 asked RBI to "pair substance over labels with classification tiers." Paragraphs 17–20 already establish exactly that.** This was the most serious error: it reads as though we had not read Chapter III. | **17**: "risk-based model tiering structure, for classification of all models"; **18**: tier guides validation intensity, approval, controls, monitoring, inventory detail; **19**: tiering based on materiality and complexity; **20**: composite risk profile | Reframe entirely. The structure exists; the gap is that nothing states the **minimum obligation at the lowest tier**. |
| **4** | Rec 2's parent-model/child-use point cited para 21. Inventory *contents* are para 22. | **22**: "The inventory, at minimum, should include… risk tier; intended use" | Cite 21 and 22. |

## C. OPPORTUNITIES MISSED — draft provisions that strengthen our asks

| Provision | Text | Why it matters |
|---|---|---|
| **Para 4(xi)** | Credit Information Companies are **themselves regulated entities** under this Guidance | Transforms our CIC point: RBI can fix the scorecard-opacity problem *within this instrument*, not merely as their regulator elsewhere |
| **Para 61** | "The oversight mechanism should also consider risks arising from **automation bias, over reliance on model outputs and decision fatigue**" | This names our exact concern. Our "unmeasured queue" ask becomes an extension of RBI's own provision rather than an invention |
| **Para 25** | "An RE should not use any model that harms consumer. Its **grievance redressal mechanism** should also address grievances arising from consumer facing models" | The natural home for our record-retrievability ask; we never cited it |
| **Paras 23–24** | Decommissioned models stay in inventory **at least ten years**; documentation period aligned to it | Gives our retention ask a concrete anchor already in the draft |
| **Para 57** | Enhanced AI documentation "to enable **traceability, reproducibility, and auditability**" | Our decision-record ask is an elaboration of 57, not a new idea |
| **Para 29** | "all models, including third-party models, are subject to independent validation **by the RE**" | The precise source of the capacity problem |

## D. Header note
The draft PDF carries placeholder header fields ("DoR.ORG.REC.xxxx/xx-xx-xxxx/2026-27", "June xx, 2026"). The press-release number 2026-2027/528 and the 24 June 2026 date are from RBI's published release, not the draft itself. Our reference block is correct but does not derive from this PDF.

## E. External citations (separately verified)
- SR 26-2 (Fed/OCC/FDIC, 17 Apr 2026) supersedes SR 11-7 ✅; excludes generative/agentic AI from scope ✅; excludes spreadsheet arithmetic from the model definition ✅; immaterial models may be identified and monitored for materiality triggers ✅
- SS1/23 **does** cover AI/ML (sub-principles expressly address AI in modelling techniques); technology-agnostic ✅ — an earlier claim that it "does not address AI systems" was **false** and has been corrected
- FREE-AI survey: 15% interpretability tooling, 18% audit logs, 21% drift monitoring ✅ (report 13 Aug 2025)
- DPDP Act 2023 s.8(7): retention exception for compliance with law ✅
