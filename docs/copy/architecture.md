# Copy + design — /architecture  (for engineers — GEO-strong)
*Technical, credible, scannable. Domain-neutral (lending systems as examples). Facts per krim-content.md; prose original.*

## 1 · Hero
EYEBROW: ARCHITECTURE
H1: Run it whole, or run it on top.
SUB: Run the whole lending operation on KrimOS, or keep the systems you have as the record of truth and run the work on top. Either way every action clears the gate before it executes.
CTA: Book a demo · Explore the platform →
PRESENTATION: signature device — KrimOS as a clean layer settling over an existing estate. It DRAWS FROM named service categories (bureaus, AA, KYC, payments, e-sign) and from typed SFTP feeds; the outbound arrow goes to borrowers, payment rails and e-sign, through the gate. **Never draw an arrow into a core, LOS or LMS — no such connector exists.** Nothing beneath is disturbed.

## 2 · The runtime
EYEBROW: HOW IT RUNS
H2: One loop, durably executed.
COPY: Every task runs the same path — perceive, reason, plan, validate, act — orchestrated by Krim-Core. Long-running work is durable: it survives crashes and deploys, retries safely, rolls back cleanly, and can be replayed exactly for any investigation.
PRESENTATION: the loop, technical; durability (event-sourced, deterministic replay) shown as a timeline you can rewind.

## 3 · The substrate
EYEBROW: UNDER THE HOOD
H2: Memory, orchestration, a shared model of the world.
COPY: Co-workers share four tiers of memory — working, short-term, long-term and episodic — so what one learns is available to all. Beneath them, a single domain model of the entities every operation touches gives the whole system one language to reason in.
PRESENTATION: three quiet technical panels — memory · orchestration · domain model. Engineer-credible, not padded.

## 4 · The integration fabric
EYEBROW: HOW IT CONNECTS
H2: Run the whole operation on it. Or run it on top of what you keep.
COPY: Bureaus, account aggregators, DigiLocker and KYC, payments and NACH, e-sign: KrimOS integrates directly with the services the credit workflow actually touches. Bulk borrower, repayment, contact and prospect files arrive by secure SFTP, typed on the way in. A lender’s own bureau, PAN and Aadhaar credentials are configured per organisation and go live only after a second person approves that exact configuration. [CLAIM FLOOR: no core / LOS / LMS adapters exist — never name one, never give a connector count.]
PRESENTATION: a map of what KrimOS draws from — named service categories, with live events vs typed SFTP feeds shown subtly. No arrow into a core / LOS / LMS.

## 5 · One architecture, every market and domain
EYEBROW: PORTABILITY
H2: The architecture never changes. The rulebook does.
COPY: The same runtime runs in every market and every domain. Only Krim-Fabric — the layer that holds the rules — changes. Move to a new jurisdiction or a new industry and you inherit the same runtime, the same audit trail, the same governance, with the local rules already in place.
PRESENTATION: a single architecture with a swappable "rules" layer; switching it re-tints the system without changing its shape.

## 6 · Close
EYEBROW: FOR ENGINEERS
H2: The page a CTO can forward.
COPY: Honest, specific, and built to be scrutinised.
CTA: Book a demo · See Trust & security →
PRESENTATION: clean; reads as built by engineers, for engineers. (Optional: "Request the technical brief" if that asset exists — [CONFIRM].)
