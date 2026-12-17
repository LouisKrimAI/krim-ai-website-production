/**
 * TrustBody — the /trust page's full content, extracted so both the Global
 * page (app/trust/page.tsx) and each regional variant
 * (app/[region]/trust/page.tsx) render the exact same structure. The only
 * thing that varies is `compliance` (same shape and reasoning as
 * components/lending/LendingBody.tsx) — everything else is identical across
 * every variant. Facts: docs/krim-content.md (Trust & security; Krim-Ledger;
 * Krim-Nyāya jurisdictions) + docs/KRIM-BRIEF.md. Graphics policy
 * (HOUSE-STYLE §7): clean glass + type only — no devices.
 */

import Reveal from '@/components/Reveal'
import JurisdictionTabs from '@/components/trust/JurisdictionTabs'
import { Section, Eyebrow, GlassCard, CTA } from '@/components/ui'
import type { ComplianceContent } from '@/components/lending/LendingBody'

const DEMO_HREF = '/contact'

// ---- deployment models (krim-content.md · Trust & security; KRIM-BRIEF §30) ----
const DEPLOYMENTS = [
  {
    name: 'Sovereign on-prem',
    note: 'Default · regulated lenders',
    body: 'The full stack runs inside your data centre. Data, model weights and orchestration stay behind your perimeter. Nothing leaves.',
    primary: true,
  },
  {
    name: 'Hybrid',
    note: 'Mid-market',
    body: 'Data and inference stay on-prem; orchestration and updates come from the Krim cloud. The sensitive half never crosses your wall.',
    primary: false,
  },
  {
    name: 'Managed SaaS',
    note: 'Fintechs & pilots',
    body: 'Fully managed inside your preferred sovereign cloud region. The same runtime, the same guarantees, run for you in-jurisdiction.',
    primary: false,
  },
]

// ---- security posture (krim-content.md · Trust & security · Posture) ----
const POSTURE = [
  {
    title: 'Encrypted end to end',
    body: 'Encrypted at rest and in transit across the whole stack, with no plaintext gaps.',
  },
  {
    title: 'Access, role by role',
    body: 'Role-based access on every action, recorded in the trail it governs.',
  },
  {
    title: 'Customer-held keys',
    body: 'You hold the keys. Krim can’t read what you haven’t chosen to share.',
  },
  {
    title: 'PII isolated by tenancy',
    body: 'Records isolated per tenant. No shared pool, no cross-tenant leakage.',
  },
  {
    title: 'Sealed, immutable trail',
    body: 'Every action streams to a sealed, append-only, tamper-evident record.',
    accent: true,
  },
]

// ---- administrative governance (platform RBAC · tenancy · quorum approval) ----
// The "who can do what, and who approved that?" question a security questionnaire
// opens with. Body budget: 144–160 chars; titles 27–29 chars. Both were tuned by
// measuring, not by eye, because the set rags at a DIFFERENT width than it reads
// wrong at (HOUSE-STYLE §14): at 1024 the columns are ~232px and every title takes
// two lines and every body six; at 1440 they are ~304px and it is one and five.
// Equal at one width is not equal at the other — a title that fits on one line at
// 1440 and a body 20 chars longer than its siblings both cost a line somewhere.
// Verified level at 1024 / 1180 / 1440 (card bodies end on the same pixel at each).
const ADMIN_CONTROLS = [
  {
    title: 'Nothing granted by accident',
    body: (
      <>
        Roles are built from templates across{' '}
        <span className="text-ink">57 permission modules</span>, each with twelve actions. When two
        grants collide, the senior role wins every time.
      </>
    ),
  },
  {
    title: 'No tenant ever sees another',
    body: (
      <>
        A record held by a different institution{' '}
        <span className="text-ink">never surfaces at all</span>. Isolation lives in the data model,
        so no query can reach a record your institution does not own.
      </>
    ),
  },
  {
    title: 'A colleague has to approve it',
    body: (
      <>
        Treasury rate resets, loan-product terms, collateral waivers and holiday calendars all wait
        for a <span className="text-mint">second pair of eyes</span> before anything takes effect.
      </>
    ),
  },
]

// ---- security & compliance standards — architecture designed around these frameworks ----
// Mix of international standards and the banking/data frameworks a security team checks for.
//
// Rendered as a grouped, typeset list rather than nine equal glass cards. The card grid read
// as a certification wall — the visual grammar of attestations we hold — while the copy says
// "designed around". A security lead who reads the cards as certificates and then asks for
// the report is a lost shortlist. The list states the same frameworks in the register the
// sentence actually means. Grouping also kills the blandest block on the site: nine identical
// bordered rectangles carrying the page's credibility payload in 17px type.
const STANDARD_GROUPS = [
  { kind: 'Information security', items: ['SOC 2 Type II', 'ISO 27001'] },
  { kind: 'Payments security', items: ['PCI DSS'] },
  { kind: 'Banking security', items: ['RBI Cyber Security Framework'] },
  { kind: 'Cybersecurity', items: ['CERT-In'] },
  { kind: 'Data protection', items: ['DPDP Act 2023', 'IT Act 2000', 'GDPR'] },
  { kind: 'AI governance', items: ['NIST AI RMF'] },
]

export default function TrustBody({ compliance }: { compliance: ComplianceContent }) {
  return (
    <main className="relative z-10">
      {/* ---- 1 · Hero — answer-first: sovereign by construction ---- */}
      <Section className="!pt-24 !pb-24 min-h-[85vh] flex items-center [&>div]:w-full">
        <div className="mx-auto max-w-[860px] text-center">
          <Reveal ground>
            <Eyebrow>Inside your walls</Eyebrow>
            <h1 className="mt-5 font-serif text-display-hero text-ink">
              <span className="block"><span className="text-grad-carved">Sovereign</span> by construction.</span>
              <span className="block">Auditable by default.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12} ground>
            <p className="mx-auto mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
              KrimOS runs <span className="text-ink">inside your perimeter</span>, on-prem by
              preference. Data, model weights and orchestration stay behind your wall.{' '}
              <span className="text-mint">Nothing leaves.</span>
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ---- 2 · Deployment — three models, on-prem the hero ---- */}
      <Section hairline>
        <Reveal ground>
          <Eyebrow>Where it runs</Eyebrow>
          <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
            Your walls are the boundary: three ways to honour them.
          </h2>
          <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
            One architecture, three deployments. On-prem is how regulated institutions run it; the
            others exist for those who want them. The guarantees never change.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {DEPLOYMENTS.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.1}>
              <div className={`glass lume relative h-full p-7 md:p-8 ${d.primary ? 'glass-mint' : ''}`}>
                <span
                  aria-hidden
                  className={`block h-[3px] w-12 rounded-full ${d.primary ? 'bg-mint' : 'bg-mint/45'}`}
                />
                <h3 className="mt-6 font-serif text-display-4 text-ink">{d.name}</h3>
                <p className="mt-3 font-sans text-body text-ink-2">{d.body}</p>
                {/* Out of flow. In flow this badge existed on one card of three
                    and charged the other two its height as trapped space at the
                    bottom of the set — a "ringer" cell. */}
                {d.primary && (
                  <span className="absolute right-7 top-7 font-mono text-label-micro uppercase tracking-[0.18em] text-mint md:right-8 md:top-8">
                    Default
                  </span>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---- 3 · Security posture ---- */}
      <Section hairline>
        <Reveal ground>
          <Eyebrow>Nothing to bolt on</Eyebrow>
          <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
            The controls a security review asks for, already in the runtime.
          </h2>
          <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
            Encryption, access, isolation and a sealed audit trail, engineered in from the start.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-6">
          {POSTURE.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 0.08}
              className="lg:col-span-2"
            >
              <div className={`glass lume flex h-full flex-col p-7 ${p.accent ? 'glass-mint' : ''}`}>
                <span
                  aria-hidden
                  className={`block h-[3px] w-12 rounded-full ${p.accent ? 'bg-mint' : 'bg-mint/45'}`}
                />
                <h3 className="mt-6 font-serif text-display-4 text-ink">{p.title}</h3>
                <p className="mt-3 font-sans text-body text-ink-2">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---- 4 · Administrative governance — roles, tenancy, quorum approval ---- */}
      <Section hairline>
        <Reveal ground>
          <Eyebrow>Hands on the controls</Eyebrow>
          <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
            Every administrator works inside a role, and no one changes the rules alone.
          </h2>
          <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
            Your administrators are governed as precisely as your agents. Every permission is{' '}
            <span className="text-mint">enforced in the runtime</span>, and every privileged change
            is recorded as it happens.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {ADMIN_CONTROLS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className="h-full">
              <div className="glass lume h-full p-7 md:p-8">
                <span aria-hidden className="block h-[3px] w-12 rounded-full bg-mint/45" />
                <h3 className="mt-6 font-serif text-display-4 text-ink">{c.title}</h3>
                <p className="mt-3 font-sans text-body text-ink-2">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.12}>
          <GlassCard accent className="mt-5 p-8 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-12">
              <div>
                <p className="font-mono text-label-micro uppercase text-ink-3">Quorum, enforced</p>
                <p className="mt-5 font-serif text-display-2 text-ink">
                  Once quorum approval is required, KrimOS{' '}
                  <span className="text-gold">refuses to start</span> without it.
                </p>
              </div>
              <div className="font-sans text-body text-ink-2 lg:border-l lg:border-soft lg:pl-12">
                <p>
                  A control that can be switched off quietly is no control at all. This one takes the
                  platform down with it, and the approvers&rsquo; votes are the only record that
                  counts, so a risk committee can be sure the chain it signed off on is the one
                  running.
                </p>
                <p className="mt-5">
                  Enforcement is checked by the build. KrimOS keeps a census of the permissions it
                  enforces and{' '}
                  <span className="text-mint">fails its own build</span> if the admin console ever
                  offers one it does not. The same gate blocks code that reads another
                  institution&rsquo;s record without an ownership check, and guards every write to
                  the audit chain, where{' '}
                  <span className="text-ink">a primary log and nine domain trails</span> hold the
                  history.
                </p>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </Section>

      {/* ---- 5 · Encoded jurisdictions — centred headline + global jurisdiction tabs ---- */}
      <Section hairline>
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal ground>
            <Eyebrow>{compliance.eyebrow ?? 'The law, encoded'}</Eyebrow>
            <h2 className="mt-4 font-serif text-display-1 text-ink">
              {compliance.heading ?? 'The rules live in the runtime, and gate every action.'}
            </h2>
            <p className="mx-auto mt-6 max-w-[58ch] font-sans text-body-lg text-ink-2">
              {compliance.intro ?? (
                <>
                  Each market&rsquo;s sectoral law is encoded in Krim-Fabric and enforced before an
                  action can fire, so a lender in any jurisdiction inherits{' '}
                  <span className="text-mint">the rules already in place</span>, updated as they change
                  without restarting the runtime.
                  {compliance.note && <span className="text-ink"> {compliance.note}</span>}
                </>
              )}
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <JurisdictionTabs items={compliance.jurisdictions} designedLabel={compliance.designedLabel} />
        </Reveal>
      </Section>

      {/* ---- 6 · The audit experience — Krim-Ledger replay ---- */}
      <Section hairline>
        <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
          <Reveal ground>
            <div>
              <Eyebrow>The audit experience</Eyebrow>
              <h2 className="mt-4 max-w-[22ch] font-serif text-display-1 text-ink">
                Every action, its rule and its verdict, on one record.
              </h2>
              <p className="mt-7 max-w-[52ch] font-sans text-body-lg text-ink-2">
                Krim-Ledger streams every action, decision, prompt, output and validation to one
                immutable trail. An auditor can replay any decision deterministically: what
                happened, the policy that applied, and the{' '}
                <span className="text-mint">validation result behind it.</span> The record is built
                as the work runs, so an inspection that once meant days of reconstruction is
                answered the same afternoon.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <GlassCard accent className="p-8 md:p-10">
              <p className="font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">
                One record carries
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  ['The action', 'what the co-worker did'],
                  ['The rule', 'the policy that applied'],
                  ['The verdict', 'pass · amber · fail'],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-baseline gap-3 font-sans text-body text-ink-2">
                    <span aria-hidden className="h-1.5 w-1.5 shrink-0 translate-y-1.5 rounded-full bg-mint" />
                    <span>
                      <span className="text-ink">{k}</span>: {v}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-soft pt-6 font-serif text-display-4 text-ink">
                Pre-execution, not post-audit. The proof is recorded as the work runs.
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      {/* ---- 7 · Security & compliance standards ---- */}
      <Section hairline>
        <Reveal ground>
          <Eyebrow>Security standards</Eyebrow>
          <h2 className="mt-4 max-w-[24ch] font-serif text-display-1 text-ink">
            Designed around the standards your security team will recognise.
          </h2>
          <p className="mt-6 max-w-[60ch] font-sans text-body-lg text-ink-2">
            We name the frameworks our architecture is built against, not certificates we hold.
            Your security team can see how each one is implemented, in the deployment we stand up
            for your pilot.
          </p>
        </Reveal>
        <Reveal>
          <dl className="mt-12 max-w-[820px] border-t border-soft">
            {STANDARD_GROUPS.map((g) => (
              <div
                key={g.kind}
                className="grid gap-x-8 gap-y-2 border-b border-soft py-5 md:grid-cols-[minmax(0,14rem)_1fr] md:items-baseline md:py-6"
              >
                <dt className="font-mono text-label-micro uppercase tracking-[0.16em] text-ink-3">
                  {g.kind}
                </dt>
                <dd className="font-serif text-display-4 leading-snug text-ink">
                  {g.items.join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      {/* ---- 8 · Close ---- */}
      <Section hairline>
        <Reveal>
          <GlassCard className="mx-auto max-w-[760px] p-10 text-center md:p-14">
            <div className="rounded-lg border border-soft px-6 py-10 md:px-10">
              <h2 className="font-serif text-display-3 leading-tight text-ink">
                Bring your security team. Bring your regulator.
              </h2>
              <p className="mx-auto mt-5 max-w-[50ch] font-sans text-body text-ink-2">
                Start with an architecture, security and integration review, then see KrimOS run
                inside the perimeter you already defend.
              </p>
              <div className="mt-9 flex justify-center">
                <CTA href={DEMO_HREF}>Book a demo</CTA>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </Section>
    </main>
  )
}
