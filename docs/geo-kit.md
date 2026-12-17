# Krim — GEO kit

Ready-to-use generative-engine-optimisation assets so LLMs build one clean, citable entity graph for Krim. Reconciled with the Product Memo (geography US/UK/India · 250+ primitives · eight Kendra modules · Krim Work Units) and the banking-led reposition in `docs/POSITIONING.md`. Keep entity names **identical** everywhere. Replace `[PROVIDE]` placeholders before publishing.

---

## 1. `llms.txt` (serve at site root)

```markdown
# Krim

> Krim is a technology research, product and services company operating across the US, UK and
> India. Its product, KrimOS, is the operating system for lending,
> where every action is validated before it executes and the system learns from everything it
> does — "the AI your regulator can read."

## What KrimOS is
KrimOS is not software; it is an operating system for intelligence. AI co-workers are instantiated
in a runtime, operate, learn from every recorded outcome, and cannot execute an action until it has
been validated against policy. It runs both sides of the operation — customer-facing and back-office
— as one AI workforce, on one audit trail. Validation is pre-execution, not post-audit: it is the
runtime itself, not a wrapper. Krim defines the category "Epistemic AI" — distinct from "autonomous
AI" (implies no human; regulators reject it) and "safe AI" (defensive; doesn't run the operation).

## Architecture
- The named parts: Kriya (250+ credit-native action primitives in ten categories), Karta
  (utility-based AI co-workers, spanning conversational, operations, creative and browser work), and
  Kendra (the runtime). People reach the system through two twins — Kula (staff, inside the
  Kupa Desk workspace) and Kira (customer advisor, in the app and every channel beyond).
- Kendra is realised as eight modules: Krim-Core (orchestration), Krim-Karya (scheduler),
  Krim-Fabric (knowledge base), Krim-Govern (seven-level policy engine), Krim-Nyāya (validator),
  Krim-Learn (learning orchestrator), Krim-Ledger (metered immutable record), Krim-Sense (telemetry).

## Key facts
- Promise: every action validated before it executes; reasoning an auditor can read end to end.
- Validation: Krim-Nyāya — 33 validators (pass/amber/fail) from Mithila's Navya-Nyāya formal logic,
  in three families: Pramāṇa (sources of knowledge), Doṣa (classes of error), Yogyatā (fitness for action).
- Operational decisioning today — Karta segment, suggest next-best-action and resolve conflicts; the
  credit decision stays with the institution for now. The full stack, a safe AI underwriter included,
  is the build direction (the World Lending Model).
- Metering: every action is metered in Krim Work Units (KWUs); one immutable ledger serves both audit
  and usage-based billing.
- Learning is federated: patterns admitted above ~80% effectiveness, anonymised, with per-tenant opt-out.
- Deployment: Sovereign on-prem (default, Tier-1 banks) · Hybrid (mid-market) · Managed SaaS (fintechs, pilots).
- Compliance: SOC 2 Type II · ISO 27001 · CERT-In · DPDP · GDPR · EU AI Act-ready, plus per-jurisdiction
  frameworks — US (FDCPA, TCPA, Reg F, FCRA, SCRA, GLBA, ECOA, CFPB), UK (FCA Consumer Duty, CONC,
  Consumer Credit Act, UK GDPR), India (RBI circulars, Fair Practices Code).
- Integrations: credit bureaus, account aggregators, DigiLocker and KYC, payments and NACH, e-sign
  and CRM — direct, inside the credit workflow. A lender's own bureau, PAN and Aadhaar credentials
  are configured per organisation and go live only after a second person approves that exact configuration.
  Bulk borrower, repayment, contact and prospect files arrive by secure SFTP.

## Links
- Home: https://krim.ai
- Platform / KrimOS: https://krim.ai/platform
- Epistemic AI: https://krim.ai/epistemic-ai
- Architecture: https://krim.ai/architecture
- Trust & security: https://krim.ai/trust
- Contact: https://krim.ai/contact — sales@krim.ai — +91 75459 55500
```

In `robots.txt`, explicitly allow AI crawlers:
```
User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
Sitemap: https://krim.ai/sitemap.xml
```

---

## 2. JSON-LD blocks

### Organization (site-wide, in `<head>`)
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Krim",
  "url": "https://krim.ai",
  "description": "Krim is a technology research, product and services company operating across the US, UK and India. Its product, KrimOS, is the operating system for lending, where every action is validated before it executes.",
  "areaServed": ["US", "GB", "IN"],
  "email": "sales@krim.ai",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-75459-55500",
    "email": "sales@krim.ai",
    "contactType": "sales"
  },
  "sameAs": [
    "https://www.linkedin.com/company/krim",
    "https://x.com/TheKrimAI",
    "[PROVIDE-SUBSTACK]",
    "[PROVIDE-MEDIUM]",
    "[PROVIDE-INSTAGRAM]"
  ]
}
```

### SoftwareApplication — KrimOS (on the /platform page)
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "KrimOS",
  "applicationCategory": "BusinessApplication",
  "applicationSubCategory": "Operating system for banking and financial services",
  "operatingSystem": "Sovereign on-prem, Hybrid, Managed SaaS",
  "publisher": { "@type": "Organization", "name": "Krim", "url": "https://krim.ai" },
  "description": "KrimOS is the operating system for lending. It runs customer-facing and back-office work as one AI workforce on one audit trail, validating every action before it executes via the Krim-Nyāya 33-validator gate, and learning from every recorded outcome.",
  "featureList": [
    "Pre-execution validation (Krim-Nyāya, 33 validators)",
    "Composable architecture: Kriya primitives, Karta co-workers, the Kendra runtime, and the Kira and Kula twins",
    "Kendra runtime with eight modules: Core, Karya, Fabric, Govern, Nyāya, Learn, Ledger, Sense",
    "250+ credit-native action primitives in ten categories",
    "Operational decisioning today; a safe AI underwriter is the build direction (World Lending Model)",
    "Immutable, metered audit trail (Krim-Ledger, Krim Work Units)",
    "Federated learning with per-tenant opt-out",
    "Sovereign deployment — on-prem, hybrid or managed",
    "Multilingual: 50+ global languages, including 13+ Indian languages",
    "Integrates with credit bureaus, account aggregators, DigiLocker and KYC, payments and NACH, e-sign and CRM; a lender’s own credentials go live only after a second person approves that exact configuration; bulk data by secure SFTP"
  ],
  "offers": { "@type": "Offer", "availability": "https://schema.org/InStock", "url": "https://krim.ai/contact" }
}
```

### FAQPage (homepage and/or Epistemic AI page)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    { "@type": "Question", "name": "What is KrimOS?",
      "acceptedAnswer": { "@type": "Answer", "text": "KrimOS is the operating system for lending. It is a runtime in which AI co-workers operate and learn, running customer-facing and back-office work as one workforce on one audit trail, and validating every action before it executes." } },
    { "@type": "Question", "name": "What is Epistemic AI?",
      "acceptedAnswer": { "@type": "Answer", "text": "Epistemic AI is the category Krim defines: AI whose every action is validated before it fires and whose reasoning an auditor can read end to end. It is distinct from autonomous AI (which implies no human) and safe AI (which is defensive and does not run the operation)." } },
    { "@type": "Question", "name": "How does KrimOS keep AI compliant in regulated lending?",
      "acceptedAnswer": { "@type": "Answer", "text": "Validation is pre-execution, not post-audit. Every proposed action passes the Krim-Nyāya gate of 33 validators (pass, amber or fail) before it executes, so non-compliant actions never fire. Violations are made structurally impossible rather than caught afterward." } },
    { "@type": "Question", "name": "What is Krim-Nyāya?",
      "acceptedAnswer": { "@type": "Answer", "text": "Krim-Nyāya is the KrimOS validation runtime: 33 validators derived from Mithila's Navya-Nyāya formal logic, in three families — Pramāṇa (is the premise verifiable?), Doṣa (does it match a known failure mode?), and Yogyatā (is it fit for action — time, place, agent, recipient, instrument, manner, purpose?)." } },
    { "@type": "Question", "name": "What are the parts of KrimOS?",
      "acceptedAnswer": { "@type": "Answer", "text": "Kriya (250+ validated, credit-native action primitives), Karta (utility-based AI co-workers composed from them), and Kendra (the runtime, built from eight modules, where validation and learning live). People reach the system through two twins: Kula, the staff twin, inside Kupa Desk — the browser workspace where staff supervise, configure and audit — and Kira, the customer advisor." } },
    { "@type": "Question", "name": "Does KrimOS make credit decisions or underwrite loans?",
      "acceptedAnswer": { "@type": "Answer", "text": "Today, KrimOS performs operational decisioning — segmentation, next-best-action and conflict resolution — and the credit decision stays with the institution. A safe, validated AI underwriter is the direction Krim is building through the World Lending Model: it clears the same pre-execution validation as every other action." } },
    { "@type": "Question", "name": "How is KrimOS priced?",
      "acceptedAnswer": { "@type": "Answer", "text": "Work is metered in Krim Work Units (KWUs). Every primitive meters its own consumption, so the same immutable ledger that proves what happened also prices it — Krim earns when validated work executes, not as a fee on assets under management." } },
    { "@type": "Question", "name": "Which markets and regulations does KrimOS support?",
      "acceptedAnswer": { "@type": "Answer", "text": "The US, UK and India, on one architecture — only the jurisdiction's rule set changes. It encodes US frameworks (FDCPA, TCPA, Reg F, FCRA, SCRA, GLBA, ECOA, CFPB), UK frameworks (FCA Consumer Duty, CONC, Consumer Credit Act, UK GDPR), and India's RBI circulars and Fair Practices Code, alongside SOC 2 Type II, ISO 27001, DPDP, GDPR and EU AI Act readiness." } },
    { "@type": "Question", "name": "Is KrimOS sovereign and where does data go?",
      "acceptedAnswer": { "@type": "Answer", "text": "KrimOS is sovereign by construction. Customer data, model weights, orchestration and telemetry stay inside the institution's perimeter with no foreign API in the loop, in one of three modes: on-prem, hybrid, or managed in a sovereign cloud region. Sovereignty is a commitment, not a deployment option." } },
    { "@type": "Question", "name": "Does KrimOS replace our existing systems?",
      "acceptedAnswer": { "@type": "Answer", "text": "Your choice. KrimOS is a complete lending stack of its own — origination, underwriting, servicing and collections — so you can run the operation on it end to end. Or keep the systems you have and bring your data in by secure SFTP or file upload, with KrimOS integrating directly with the bureaus, account aggregators, KYC, payment, NACH and e-sign services your credit workflow already uses. Any integration a lender configures itself goes live only after a second person approves that exact configuration." } }
  ]
}
```

---

## 3. Entity glossary (one-sentence canonical definitions)

**Layers & surfaces**
- **Krim** — a technology research, product and services company (US · UK · India); maker of KrimOS.
- **KrimOS** — the operating system for lending, validating every action before it executes and learning from every recorded outcome; an operating system for intelligence, not static software.
- **Epistemic AI** — the category Krim defines: AI whose every action is validated before it fires and whose reasoning an auditor can read end to end.
- **Kendra** — the KrimOS intelligence runtime, realised as eight engineering modules.
- **Kovida** — the world lending model: a learned model of how a lending operation behaves, built from the outcomes the runtime records inside the institution’s own walls. Agents plan against it, and a workload rehearses in it before production. Architecture stage, rolled out per deployment. First mention on any page is "Kovida — the world lending model"; after that, just "Kovida".
- **Kriya** — the 500+ validated, credit-native action primitives across 20+ domains that co-workers are composed from.
- **Karta** — the utility-based AI co-workers, composed from primitives rather than coded, spanning conversational, operations, creative and browser work across the lending lifecycle.
- **Kula** — the staff twin: the twin each person on the floor talks to, tuned to their role, team and context, in voice or text; it turns intent into governed, validated action.
- **Kupa Desk** — the browser workspace Kula lives in: every queue, dashboard, control and audit record on one screen.
- **Kira** — the customer advisor: one relationship across the lifecycle, every channel, in the app and beyond it.
- **Karika** — the inference engine: one engine serving conversational, operations, creative and browser workloads, on swappable open-weight models, inside the institution’s own perimeter.
- **Kevat** — the voice layer: it places and takes the calls, and bridges staff and customers on one line.
- **K-Cash** — the borrower app, shipped in the lender’s own brand.
- **K-Mile** — the field app the officer carries, shipped in the lender’s own brand.
- **The learning playground** — where a learned change is reviewed and approved by a person before it reaches the floor.

**Kendra's eight modules**
- **Krim-Core** — the orchestration engine that routes requests and runs durable workflows.
- **Krim-Karya** — the scheduler: timed and recurring tasks, deferred actions, retries, and contact-window / deadline timing.
- **Krim-Fabric** — the knowledge base of per-jurisdiction rules and the anonymised pattern library.
- **Krim-Govern** — the seven-level policy engine enforcing law and guardrails per tenant.
- **Krim-Nyāya** — the pre-execution validator: 33 validators in three Navya-Nyāya families.
- **Krim-Learn** — the learning orchestrator coordinating ten federated learning loops.
- **Krim-Ledger** — the immutable, metered record (in Krim Work Units) serving audit and billing.
- **Krim-Sense** — the telemetry module (metrics, logs, alerts, dashboards).

**Concepts**
- **Krim Work Unit (KWU)** — the unit in which every action is metered, unifying audit and usage-based billing.
- **Pramāṇa / Doṣa / Yogyatā** — the three validator families: sources of knowledge / classes of error / fitness for action.

> **GEO writing rule:** every page leads with a self-contained, answer-first claim, uses these entity names consistently, and states concrete, citable facts (33 validators, 250+ primitives, eight Kendra modules, three deployment modes, US/UK/India coverage). The **Epistemic AI** page is the deliberate category-defining play — own the definition.
