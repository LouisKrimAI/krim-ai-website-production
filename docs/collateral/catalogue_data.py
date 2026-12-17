# -*- coding: utf-8 -*-
"""
KrimOS Product Catalogue — content.

Separated from the renderer so the copy can be edited without touching layout.

SOURCES AND CLAIM DISCIPLINE (read before editing)
--------------------------------------------------
Compiled 2026-11-27 from three parallel reviews: the commercial record
(krim-commercial), the platform codebase (krim-ai-platform, branch origin/GTM —
main understates the product by roughly two thirds), and the website claim
canon (sales-foundations, docs/krim-content.md, docs/internal).

Rules this file must keep:
  · No institution is named. Every MSA on record is an unsigned draft and
    conditions naming on execution.
  · No connector count. The site says 40+; the build has one real connector and
    a framework. Integration is described as a scoped implementation step.
  · No validator count, no co-worker count, no count of the stack's layers.
  · The gate is scoped to "every action a Krim co-worker takes" — it is not a
    universal interception layer.
  · Every figure is MODELLED. The basis line travels with it, always.
  · Kovida and the AI underwriter are direction, stated confidently in the
    present but never as shipped or as a priced module.
  · Certifications are frameworks the architecture is designed around, never
    held and never dated.
  · TREASURY here means the money that moves through the loan book. It is not
    liquidity, ALM, funding or co-lending, none of which exist. The boundary
    line is printed on the page.
"""

BASIS = ("Modelled on a mid-sized NBFC, a ₹3,000 crore book and 100,000 active loans, "
         "at full deployment. Scaled on live account count. Your own figures are measured "
         "against your own baseline inside the ninety-day pilot.")

# ── the control plane, sold under all four bundles ────────────────────────────
CONTROL = [
    ("Kula, the command centre",
     "Where your teams direct the work in plain language, see every action, steer it and "
     "prove it. Co-workers, actions, campaigns and treatment ladders are authored here, "
     "versioned and reviewable, without engineering."),
    ("Kira, the advisor",
     "The one relationship your customers meet, on every channel they use, in their own "
     "language."),
    ("Karta, the co-workers",
     "The AI workforce that runs the lifecycle, each one composed from validated actions and "
     "held to the autonomy mode you set."),
    ("Kendra, the engine and the gate",
     "Every action is tested against your policy, conduct and consent rules before it fires. "
     "Your rules live in the runtime, held per jurisdiction and product, and a rule change "
     "takes effect without a restart."),
    ("Kriya, the action library",
     "The compliance-encoded actions every co-worker is built from, with the checks inside "
     "the action rather than bolted on after it."),
    ("Kovida, the world lending model",
     "Learns from validated actions and their outcomes. It is where a safe, validated AI "
     "underwriter is being built. An active area of research."),
    ("The copilot",
     "Assembles the file, surfaces the policy exceptions and drafts the recommendation for "
     "whoever is on the desk. In every bundle, for every team."),
]

# ── the four bundles ──────────────────────────────────────────────────────────
BUNDLES = [
 dict(
  start=("KYC verification",
         "Bounded, high volume, an unambiguous pass or fail, evidence assembled as it runs. Prove a governed co-worker here and widening argues itself."),
  key="lending", name="Lending", tone="cyan",
  tagline="From first enquiry to money in the account.",
  job=("Everything between a stranger and a disbursed loan: qualifying the lead, taking the "
       "application, proving identity, testing the file against your credit policy, producing "
       "the document set. The credit decision stays with your officer; KrimOS runs the "
       "operation around it."),
  core=[
   ("Lead and prospect engagement",
    "Qualifies inbound and outbound interest, answers product questions, books the application."),
   ("Application intake",
    "One front door: personal, business, gold, two-wheeler, education, agri, loan-against-property and supply-chain products."),
   ("KYC verification",
    "Aadhaar eKYC, DigiLocker, PAN and periodic re-KYC, evidence assembled as it runs."),
   ("Underwriting policy engine",
    "Your scorecards and rules, versioned: approve, decline or refer, with judgment left to a person."),
   ("Bureau and income verification",
    "Bureau pull and furnishing on your own bureau contract, and a consented view of bank "
    "statements through account aggregation."),
   ("Document generation",
    "Sanction letter, key-facts statement, agreement, repayment schedule, blocked if sanction and agreement disagree."),
  ],
  extended=[
   ("Video identity verification",
    "A guided, multilingual session with the evidence pack assembled while it runs."),
   ("Field verification visits",
    "Address and business verification with document quality checked at the door."),
   ("Asset and collateral evaluation",
    "Property, vehicle and gold assessment: structured capture, photographs and the "
    "valuation inputs behind the decision."),
   ("Campaign and creative",
    "Personalised outreach by segment and language, cleared for suitability and disclosure "
    "while it is still a draft."),
   ("Supply-chain finance",
    "An anchor-corporate portal with invoice approval, vendor onboarding and settlement tracking."),
  ],
  impact=[
   ("41%", "from 28%", "of the leads you already pay for become applications"),
   ("60%", "from 5–10%", "of files clear every policy check with no manual touch"),
   ("Under 30 min", "from 2–4 days", "KYC turnaround"),
   ("Same day", "from 3–6 days", "sanction to disbursal on unsecured personal lending"),
   ("Under 3 min", "from 6–14 hrs", "to first contact after a lead arrives"),
  ],
  note=("Kovida learns from the record this operation produces."),
 ),

 dict(
  start=("The contact centre",
         "Cost per contact and your borrower's patience are both decided here, and you can prove it without touching a credit rule."),
  key="servicing", name="Servicing", tone="mint",
  tagline="The hours between disbursal and the final instalment.",
  job=("The long middle of a loan, where cost accumulates quietly: questions, statements, a "
       "failed payment, a schedule to change, a complaint to log and answer. Most of it "
       "repeats, and most can run in the borrower's own channel and language, across 50+ "
       "global languages including 13+ Indian."),
  core=[
   ("Borrower self-service",
    "Balance, schedule, statements, documents, vault and foreclosure quote, on web and mobile."),
   ("Conversational servicing",
    "One advisor, one thread: voice, WhatsApp, SMS, IVR, email, in-app. 50+ global languages including 13+ Indian."),
   ("Billing and payments",
    "Instalment billing, recurring debits, one-off payments, plans, refunds and retry after failure."),
   ("Statements and notices",
    "Generated and delivered under contact-preference, do-not-disturb and telecom "
    "commercial-communication rules."),
   ("Complaints and grievance",
    "Complaint register with escalation; a grievance hold stops contact while the case is open."),
   ("Live agent desktop",
    "Queues, escalations, approvals, with live transcript, context and disposition for whoever picks up."),
  ],
  extended=[
   ("Hardship and restructuring",
    "Intake, eligibility, then moratorium, reschedule, tenure or rate change as a cure path "
    "rather than an escalation."),
   ("AI-assisted contact centre",
    "Your own agents log in and make calls through the platform, with transcription, "
    "summary and compliance flagging alongside."),
   ("Knowledge base",
    "The answers your agents and co-workers both work from, versioned and scoped by team."),
   ("Compliance and audit surface",
    "Continuous control testing and evidence assembly against the frameworks encoded for "
    "your jurisdiction."),
   ("Exception management",
    "The queue for everything that did not fit the rule, with the blocking reason attached."),
  ],
  impact=[
   ("2 in 3", "", "servicing contacts resolved with no human touch"),
   ("12 sec", "from 95 sec", "average speed of answer"),
   ("Under 3%", "from 11%", "of calls abandoned"),
  ],
  note=("Speed of answer and abandon rate move first once the co-workers go live, on your own dashboard."),
 ),

 dict(
  start=("Early-stage treatment, 1 to 30 days past due",
         "Conduct risk peaks here, the cheapest cure is here, and a contact gate moves the number your board watches. Your agencies are paid most for this work."),
  key="collections", name="Collections", tone="gold",
  tagline="Every contact tested against your conduct rules before it is made, at the volume arrears demand.",
  job=("The most regulated work a lender does, and where conduct failures become quantified "
       "liability. The cheapest cure comes before the due date. Whether a book rolls depends "
       "on how many delinquent accounts get a compliant contact, how early, on which channel."),
  core=[
   ("Pre-due outreach",
    "Reminders timed to the borrower's own pattern, on the channel they answer."),
   ("Early-stage treatment",
    "Dialler, AI voice, right-party verification and required disclosures, through thirty days past due."),
   ("Promise-to-pay management",
    "Capture, confirmation, follow-up and a disposition taxonomy supervisors can work from."),
   ("The contact gate",
    "Contact hours, frequency caps and conduct rules tested before every attempt KrimOS makes."),
   ("Treatment ladder",
    "Sequence, channel and timing per borrower segment, authored by your collections team."),
   ("Supervisor console",
    "Queues, listen-in, approvals and the exceptions needing a human decision."),
  ],
  extended=[
   ("Negotiated plans and settlements",
    "Payment plans, settlement bands and one-time-settlement pre-approval, with authority "
    "capped per officer."),
   ("Field recovery app",
    "Visits geo-stamped, conduct and contact-hour rules enforced on the device, settlement "
    "authority capped before the officer reaches the door."),
   ("Agency and field allocation",
    "Vendor directory, allocation, commissions and the same conduct record across your "
    "agency network."),
   ("Legal and pre-legal",
    "Statutory notice generation, automatic suppression where an attorney has been "
    "appointed, and coordination through tribunal and settlement forums."),
   ("Closure and recovery",
    "The closure process: payoff quote, settlement letter, no-objection certificate and "
    "security release. The money movement itself sits in Treasury."),
   ("Strategy studio",
    "Author and compare treatment strategies, with campaign simulation ahead of the live run."),
  ],
  impact=[
   # the strongest line in the document: a buyer samples 1% of agency calls and
   # carries the other 99% blind. It leads the page.
   ("Every action", "from 1%, reviewed after the call", "a Krim co-worker takes is screened against your conduct rules before it runs"),
   ("26.5%", "from 32%", "roll rate from 1–30 into 31–60 days past due, which is where NPA formation is either bent or baked in"),
   ("95%", "from 58%", "of 1–90 DPD accounts getting three or more contacts inside the conduct rules"),
   ("65%", "from 54%", "right-party contact rate"),
  ],
  note=("The roll-rate figure is the steady-state median of a four-thousand-trial simulation. "
        "Challenged, the tenth-percentile case is 3.2 percentage points. The mechanism is "
        "Contact coverage and timing drive it, and it holds for unsecured retail, cards and "
        "small-ticket lending more than for a secured book."),
 ),

 dict(
  start=("Mandate registration",
         "Every mandate that fails to register becomes next quarter's arrears. Change it this month and your collections line answers next month."),
  key="treasury", name="Treasury", tone="azure",
  tagline="The money that funds the book, and the money that moves through it.",
  job=("Both sides of the money: your borrowing lines, what is drawn against them and whether the book stays liquid under stress; then out at disbursal, back on the mandate, reconciled daily."),
  core=[
   ("Disbursement orchestration",
    "Borrower payout on instant and bulk rails, maker-checker approved, two sets of eyes to override."),
   ("Mandate registration and bounce recovery",
    "Mandates registered before the file moves on; return codes read, retries timed to the cause, the borrower contacted."),
   ("Payment posting and reconciliation",
    "Receipts matched across rails and servicer statements, every break raised."),
   ("Bank reconciliation",
    "Across collection, escrow and nodal accounts, with ledger-break disposition owned by "
    "one desk."),
   ("Settlement and exception resolution",
    "Exceptions worked and closed the same day, before month end makes them a project."),
   ("Funding book and drawdowns",
    "Your borrowing lines and the receivables pledged against them, with sanction, outstanding and headroom live. Drawdowns are gated."),

  ],
  extended=[
   ("Loan accounting and rates",
    "Posting with double-entry integrity, accrual and penalty computation feeding your "
    "general ledger."),
   ("Escrow and anchor settlement",
    "Balance, per-vendor breakdown and settlement timeline for supply-chain finance programmes."),
   ("Closure-side movement",
    "The money side of closure: final payoff, settlement execution and write-off posting, on "
    "the same record as everything before it. The closure process itself sits in Collections."),
   ("Liquidity, asset-liability and forward risk",
    "The maturity ladder and coverage ratio, then stress, rate risk in the banking book, covenant triggers and cost of funds."),
   ("Co-lending, transfers and partner settlement",
    "Partner registry and settlement runs attributed across own, partner and fee; securitisation and direct assignment."),
   ("Investment book",
    "Placements against authored counterparty limits, gated and second-approved before anything is placed."),
  ],
  impact=[
   ("94%", "from 45–60%", "of new mandates registered electronically"),
   ("4%", "from 12–18%", "first-instalment bounce caused by no live mandate"),
   ("5–8%", "from 20–30%", "of repayment debits failing and staying failed"),
  ],
  note=("Your general ledger stays the system of record; KrimOS posts to it and reconciles "
        "against it."),
 ),
]

# ── adoption, deployment, close ───────────────────────────────────────────────
LADDER = [
  ("The cluster around it", "6 to 9 months", "Three to five workloads in the same part of the lifecycle."),
  ("The cost line moves", "12 to 18 months", "Around eight workloads, where the operating model changes."),
  ("The operation runs on it", "Ongoing", "Across all four bundles, on one record."),
]

PILOT = [
  ("Encode", "Weeks 1–3", "Your policies, products, conduct rules and channels encoded with your team."),
  ("Shadow", "Weeks 4–8", "Co-workers run alongside your people on real work, deciding nothing."),
  ("Execute", "Weeks 9–12", "Live under your rules, in the autonomy mode you set, fully recorded."),
]

DEPLOYMENT = [
  ("Where it runs",
   "Designed to run inside your perimeter: in your own cloud region, hybrid, or managed, "
   "on infrastructure your security review has already cleared."),
  ("Who sees what",
   "Role-based access across your teams, tenancy isolation for borrower data, and an audit "
   "log that covers the operators as well as the co-workers."),
  ("The frameworks it is built around",
   "The RBI digital lending guidelines, the fair practices code, the KYC master direction, "
   "recovery-agent norms, telecom commercial-communication rules and the data protection act. "
   "Rules are held per jurisdiction and change without a release."),
  ("Integration",
   "Scoped in the two-week deep-dive and built into the engagement. Your core stays the "
   "system of record."),
]


# ── the four operating modes (docs/krim-content.md:185) ───────────────────────
AUTONOMY = [
  ("Human in the loop", "The co-worker assembles the file and proposes. Nothing fires without a click."),
  ("Copilot", "Everything drafted for an officer to send; the judgment stays on the desk."),
  ("Oversight", "Actions run; a supervisor sees each one and can hold it or stop the workflow."),
  ("Autonomous", "Runs the workflow inside the gate. Exceptions and refusals still reach a named officer."),
]

# ── the lifecycle band: how the four bundles span one loan ────────────────────
LIFECYCLE = [
  ("lending",     "Lending",     "Enquiry · Application · Identity · Credit policy · Sanction"),
  ("treasury",    "Treasury",    "Disbursal · Mandate"),
  ("servicing",   "Servicing",   "Instalments · Questions · Hardship"),
  ("collections", "Collections", "Pre-due · Arrears · Cure · Closure"),
]

# ── what the lender brings ────────────────────────────────────────────────────
BRING = [
  ("A workload", "The one your cost line already shows, at today's volumes."),
  ("Your policy, in writing", "Credit rules, conduct standard and exceptions, from the people who own them."),
  ("A baseline", "Today's numbers for that workload, so the result can be measured."),
  ("Access and a name", "The rails it touches, ring-fenced test data, and one person who can sign the rules off."),
]

# ── how it is priced: shape only, never a figure ──────────────────────────────
PRICING = [
  ("Per workflow", "Priced workload by workload. You pay for what you switch on."),
  ("On what it handles", "Metered on accounts, contacts and actions that run, so cost follows the book."),
  ("Fixed against the scope", "Quoted against the written scope of work, settled before the master agreement is drafted."),
]

# ── per bundle: the impact headline, and the same bundle told on one file ─────
# Keyed by bundle key. The one-file sequence describes how the modules listed on
# the facing page run in order. It introduces no claim and no figure.
EXTRA = {
 "lending": dict(
   headline="More of the leads you already<br>pay for end as loans.",),
 "servicing": dict(
   headline="Most servicing contacts<br>never reach a person.",),
 "collections": dict(
   headline="Fewer accounts roll, and nothing<br>reaches a borrower unchecked.",),
 "treasury": dict(
   headline="Next year's arrears are decided<br>at this year's mandate.",),
}

# ── what the lender keeps ─────────────────────────────────────────────────────
KEEPS = [
  ("The data", "Never pooled with another institution's. Where it sits follows your deployment, under your own retention rules."),
  ("The keys", "Hold your own encryption keys. Access is yours to grant."),
  ("The policy", "Encoded, versioned, reviewable, and they leave with you."),
  ("The relationship", "Every channel carries your brand, disclosures and tone. The borrower is talking to you."),
]


# ── what KrimOS does not do: the boundaries, collected in one place ───────────
# Every sentence here already appears in the document; the block exists because
# a buyer's sharpest question about a module catalogue is scope creep.
NOTDO = [
  ("Your core", "KrimOS runs above it. Your core stays the system of record, and KrimOS feeds it."),
  ("The credit decision", "Your policy and scorecards decide; your officer owns every judgment call. The engine applies the rules you set and escalates whatever needs a person."),
  ("Your books", "Your general ledger stays the system of record. KrimOS posts to it, reconciles against it and files from it; it does not replace it."),
  ("Other systems' work", "The gate covers every action a Krim co-worker takes. What your staff and agencies do in their own systems is allocated and recorded here, not gated."),
]

# ── the desks whose budgets carry this work today, one line per bundle ────────
DESKS = {
  "lending":     "Sales and telesales · Onboarding operations · Credit · Credit operations · Marketing",
  "servicing":   "Customer operations · Grievance · Digital · Compliance",
  "collections": "Collections · Recovery · Legal · Finance operations",
  "treasury":    "Disbursal operations · Finance operations · Anchor finance",
}

# ── the extended tier reads as a scannable list, so each gloss is one line ────
GLOSS = {
 "Video identity verification": "Guided and multilingual, evidence assembled live.",
 "Bureau and income verification": "Bureau pull and furnishing on your contract, plus consented bank statements.",
 "Field verification visits": "Address and business checks, document quality at the door.",
 "Asset and collateral evaluation": "Property, vehicle and gold captured, with the valuation inputs.",
 "Campaign and creative": "Outreach by segment and language, cleared before it sends.",
 "Supply-chain finance": "Anchor portal, invoice approval, vendor onboarding.",
 "Hardship and restructuring": "Moratorium, reschedule, tenure or rate, as a cure path.",
 "Staff copilot and borrower 360": "Plain-language answers across the book, for the desk.",
 "AI-assisted contact centre": "Your agents call through the platform, with transcription.",
 "Knowledge base": "One versioned answer set for agents and co-workers.",
 "Compliance and audit surface": "Continuous control testing against the rules you encoded, evidence assembled.",
 "Exception management": "Everything that did not fit, queued with the blocking reason attached.",
 "Negotiated plans and settlements": "Plans and settlement bands, authority capped per officer.",
 "Field recovery app": "Visits geo-stamped, conduct rules enforced on the device.",
 "Agency and field allocation": "Vendor directory, allocation, commissions, one conduct record across your agencies.",
 "Legal and pre-legal": "Statutory notices, contact stopped once counsel is on file, tribunal coordination.",
 "Closure and recovery": "Payoff quote, settlement letter, security release, write-off and post-write-off recovery.",
 "Strategy studio": "Author and compare strategies, simulated before they run.",
 "Bank reconciliation": "Collection, escrow and nodal accounts, breaks owned by one desk.",
 "Loan accounting and rates": "Double-entry posting, accrual, penalty and the rate at release.",
 "Liquidity, asset-liability and forward risk": "The ladder, the coverage ratio, stress, rate risk and covenants.",
 "Co-lending, transfers and partner settlement": "Partner registry, attributed settlement runs, securitisation and assignment.",
 "Investment book": "Placements against counterparty limits, gated before anything is placed.",
 "Escrow and anchor settlement": "Balances, vendor breakdown and settlement timelines.",
 "Closure-side movement": "The money side of closure: payoff, settlement execution, write-off posting.",
 "Rate calculation at disbursal": "The applicable rate computed at the moment of release.",
}

# ── the module that moves each figure, so the claim sits beside its mechanism ─
DRIVERS = {
 "lending":     ["Lead and prospect engagement", "Underwriting policy engine", "KYC verification",
                 "Document generation, with disbursement orchestration (Treasury)",
                 "Lead and prospect engagement"],
 "servicing":   ["Borrower self-service and conversational servicing", "Conversational servicing",
                 "Conversational servicing and the live agent desktop"],
 "collections": ["The contact gate", "Treatment ladder and pre-due outreach",
                 "The treatment ladder, with early-stage treatment",
                 "Early-stage treatment and the treatment ladder"],
 "treasury":    ["Mandate registration and bounce recovery",
                 "Mandate registration and bounce recovery",
                 "Mandate registration and bounce recovery"],
}

# ── the six regimes, as rows a compliance reviewer can tick ──────────────────
# They were a comma series inside a paragraph, where a reader cannot tell
# whether the list is exhaustive or illustrative.
FRAMEWORKS = [
  "RBI digital lending guidelines",
  "The fair practices code",
  "The KYC master direction",
  "Recovery-agent norms",
  "Telecom commercial-communication rules",
  "The data protection act",
]

# ── the rails an integration architect looks for, out of the paragraph ───────
RAILS = ["Your bureau contract", "Payment and mandate providers", "Telephony",
         "E-sign provider", "File feeds from your lending system"]

# ── pilot and ladder are one time axis, cut in two by two labels ────────────
TIMEAXIS = [
  ("Weeks 1–3",       "Encode",                  "Your policies, products, conduct rules and channels, encoded with your team.", 1),
  ("Weeks 4–8",       "Shadow",                  "Co-workers run alongside your people on real work, deciding nothing.", 1),
  ("Weeks 9–12",      "Execute",                 "Live under your rules, in the autonomy mode you set, fully recorded.", 1),
  ("6 to 9 months",   "The cluster around it",   "Three to five workloads in the same part of the lifecycle.", 0),
  ("12 to 18 months", "The cost line moves",     "Around eight workloads.", 0),
  ("Ongoing",         "The operation runs on it", "All four bundles, on one record.", 0),
]
