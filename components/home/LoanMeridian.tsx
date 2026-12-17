'use client'

/**
 * LoanMeridian — homepage §9 "Inside the lifecycle": the deep instrument.
 *
 * The glanceable version of this section (LifecycleOverview, §2 #lifecycle)
 * opens the page with the same eight stages and the outcomes; this one is the
 * proof of depth for readers who have scrolled through the argument — the
 * interactive horizon, the per-stage console, and the oversight layer. The
 * three-outcome payoff band moved up into the overview.
 *
 * One continuous current. The cyan→mint line is the loan's life — it enters
 * cyan (in-flow) and resolves toward mint (validated) as KrimOS clears each
 * stage. Gold is reserved for the oversight layer beneath, which watches
 * every step and never decides.
 *
 * The horizon is HOVER-ACTIVATED: hovering a waypoint pre-highlights it instantly
 * and commits ~90ms later, so a fast cursor sweep settles on the stage you rest on
 * rather than strobing through all eight (click + keyboard bypass the debounce).
 * Selecting a stage glides a CSS traveller, fires a one-shot validation pulse, and
 * cross-fades the CONSOLE — a glass "runtime surface" where the stage's operations
 * render as a uniform matrix of responsive glass cells (groups flattened to a tag,
 * so the panel never reflows). SSR-safe: framer only for opacity/stagger with an
 * explicit initial; all position glides are CSS. Colours are token values.
 * Facts: krim-content.md.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import Reveal from '@/components/Reveal'
import { Section, Eyebrow } from '@/components/ui'

const EASE_CSS = 'cubic-bezier(0.16,1,0.3,1)'
const GOLD = 'var(--gold-rgb)' // amber/gold token — oversight / boundary
const MINT = 'var(--mint-rgb)'
const HOVER_DEBOUNCE = 90 // ms — commit the stage the cursor settles on, skip a fast sweep

// The current: cyan (in-flow) warming to mint (validated) across the lifecycle.
const CURRENT = 'linear-gradient(90deg, rgb(var(--c-cyan) / 0.9) 0%, rgb(var(--c-mint) / 0.95) 100%)'

type Group = { label: string; items: readonly string[] }
type Stage = {
  n: string; area: string; rgb: string; role: string
  impact: string; groups: readonly Group[]
}

// Eight stages, lifecycle order. `rgb` samples the cyan→mint current. Every
// group carries exactly three items — so the console never reflows when you
// switch stages. Exported: LifecycleOverview (§2) renders the same stages as
// the glanceable current — one source of truth.
export const STAGES: Stage[] = [
  { n: '01', area: 'Acquisition', rgb: 'var(--cyan-rgb)', role: 'Growth & contact centre', impact: 'No enquiry waits, whatever the volume.',
    groups: [
      { label: 'Reach', items: ['Enquiry handling', 'Eligibility pre-check', 'Multilingual outreach'] },
      { label: 'Convert', items: ['Application invite', 'Abandoned re-engagement', 'Channel routing'] },
    ] },
  { n: '02', area: 'Origination', rgb: 'var(--cyan-rgb)', role: 'Credit operations', impact: 'Complete files, first time — nothing stalls.',
    groups: [
      { label: 'Intake & identity', items: ['Application capture', 'KYC / KYB', 'Sanctions screening'] },
      { label: 'Documents & data', items: ['Document capture', 'OCR & extraction', 'Bureau pulls'] },
      { label: 'Routing', items: ['Triage & prioritise', 'Stalled-file chase', 'Hand-off to underwriting'] },
    ] },
  { n: '03', area: 'Underwriting support', rgb: 'var(--stage-3)', role: 'Credit risk', impact: 'Underwriters see only the judgment cases.',
    groups: [
      { label: 'Prepare', items: ['File assembly', 'Affordability evidence', 'Income & employment'] },
      { label: 'Check', items: ['Policy & eligibility', 'Adverse-action notices', 'Exception flags'] },
    ] },
  { n: '04', area: 'Disbursal', rgb: 'var(--stage-4)', role: 'Loan operations', impact: 'Funds move the moment every check clears.',
    groups: [
      { label: 'Contract', items: ['Agreement generation', 'E-sign', 'Compliance pre-checks'] },
      { label: 'Fund', items: ['Disbursal', 'Autopay enrolment', 'Welcome & first payment'] },
    ] },
  { n: '05', area: 'Servicing', rgb: 'var(--stage-5)', role: 'Servicing & support', impact: 'Answers on first contact, day or night.',
    groups: [
      { label: 'Money', items: ['Payments & autopay', 'Statements', 'Reconciliation'] },
      { label: 'Care', items: ['Queries & changes', 'Self-serve resolution', 'Multilingual support'] },
      { label: 'Lifecycle', items: ['Renewals & top-ups', 'Account maintenance', 'Human hand-off'] },
    ] },
  { n: '06', area: 'Collections', rgb: 'var(--stage-6)', role: 'Collections & cure', impact: 'Recovery worked to the rule, every contact cleared before it goes out.',
    groups: [
      { label: 'Contact', items: ['Right-party contact', 'Consent & hours checks', 'Frequency caps'] },
      { label: 'Cure', items: ['Payment plans', 'Promise-to-pay', 'Settlement'] },
      { label: 'Stages', items: ['DPD 1–30', 'DPD 31+', 'Early-warning'] },
    ] },
  { n: '07', area: 'Hardship', rgb: 'var(--stage-7)', role: 'Care & complaints', impact: 'Care at scale, inside the rules.',
    groups: [
      { label: 'Support', items: ['Hardship signposting', 'Restructuring', 'Forbearance'] },
      { label: 'Resolve', items: ['Disputes & complaints', 'Vulnerable routing', 'Case handover'] },
    ] },
  { n: '08', area: 'Closure', rgb: MINT, role: 'Retention', impact: 'A clean close, and the next conversation.',
    groups: [
      { label: 'Close', items: ['Payoff & settlement', 'NOC / lien release', 'Account closure'] },
      { label: 'Grow', items: ['Win-back', 'Cross-sell', 'Next-product offer'] },
    ] },
]

// The oversight layer — human control first (HITL + Kupa Desk), then the
// cross-cutting functions it covers. Every note traces to docs/krim-content.md.
const OVERSIGHT = [
  { name: 'Reserved for people', note: 'low-confidence and high-risk decisions stay with a person' },
  { name: 'Kupa Desk', note: 'see, set, step in, prove' },
  { name: 'Risk & portfolio', note: 'early-warning, strategy testing' },
  { name: 'Compliance & audit', note: 'evidence by construction' },
  { name: 'Fraud & financial crime', note: 'anomalies surfaced' },
  { name: 'MIS & reporting', note: 'the operating picture, read off the record' },
] as const

// A small node sitting on the current — repeated at each band's eyebrow.
function Node({ rgb }: { rgb: string }) {
  return (
    <span aria-hidden className="relative block h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: `rgb(${rgb})`, boxShadow: `0 0 10px rgba(${rgb},0.7)` }} />
  )
}

export default function LoanMeridian() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(1)
  const [hovered, setHovered] = useState<number | null>(null)
  const pending = useRef<number | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const s = STAGES[active]

  // commit a stage now (click / keyboard) — clears any pending hover commit
  const commit = useCallback((i: number) => {
    if (timer.current) { clearTimeout(timer.current); timer.current = null }
    pending.current = null
    setActive(i)
  }, [])

  // hover: pre-highlight instantly, commit the LATEST hovered stage after a beat
  const queueHover = useCallback((i: number) => {
    setHovered(i)
    if (i === active) {
      if (timer.current) { clearTimeout(timer.current); timer.current = null }
      return
    }
    pending.current = i
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      if (pending.current !== null) setActive(pending.current)
      timer.current = null
    }, reduce ? 0 : HOVER_DEBOUNCE)
  }, [active, reduce])

  const clearHover = useCallback(() => {
    setHovered(null)
    if (timer.current) { clearTimeout(timer.current); timer.current = null }
    pending.current = null
  }, [])

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  const onKey = (e: React.KeyboardEvent) => {
    const last = STAGES.length - 1
    let n = active
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = Math.min(active + 1, last)
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = Math.max(active - 1, 0)
    else if (e.key === 'Home') n = 0
    else if (e.key === 'End') n = last
    else return
    e.preventDefault()
    commit(n)
    btnRefs.current[n]?.focus()
  }

  return (
    <Section hairline id="who">
      <Reveal ground>
        <div className="mx-auto max-w-[760px] text-center">
          <Eyebrow>Inside the lifecycle</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-[26ch] font-serif text-display-1 text-ink">
            Every stage, on the record.
          </h2>
          <p className="mx-auto mt-5 max-w-[56ch] font-sans text-body-lg text-ink-2">
            Co-workers run each stage under your rules — the work moves faster, and{' '}
            <span className="text-gold">the proof files itself</span> as it runs.
          </p>
        </div>
      </Reveal>

      {/* SSR discovery floor: the console mounts only the active stage, so every
          stage's substance is server-rendered here for crawlers and readers. */}
      <ul className="sr-only">
        {STAGES.map((st) => (
          <li key={st.n}>
            {st.area} ({st.role}): {st.impact}{' '}
            {st.groups.map((g) => `${g.label} — ${g.items.join(', ')}`).join('; ')}
          </li>
        ))}
      </ul>

      {/* ===== the horizon — hover or select a stage ===== */}
      <Reveal delay={0.12}>
        <div
          className="mt-16 hidden lg:block"
          role="tablist"
          aria-label="Lending lifecycle stages"
          onKeyDown={onKey}
          onMouseLeave={clearHover}
        >
          <div className="relative">
            {/* the current — channelled: bed (always legible) · bloom · core (gold dip at underwriting) · flow */}
            <div aria-hidden className="absolute left-[6.25%] right-[6.25%] top-[7px] h-px -translate-y-px opacity-[0.18]" style={{ background: 'linear-gradient(90deg, rgb(var(--c-cyan) / 0.5), rgb(var(--c-mint) / 0.5))' }} />
            <div aria-hidden className="absolute left-[6.25%] right-[6.25%] top-[7px] h-[2px] -translate-y-px opacity-40 blur-[6px]" style={{ background: CURRENT }} />
            <div aria-hidden className="absolute left-[6.25%] right-[6.25%] top-[7px] h-px -translate-y-px opacity-90" style={{ background: CURRENT }} />
            {(
              <div aria-hidden className="meridian-flow motion-reduce:hidden absolute left-[6.25%] top-[6px] h-px w-[22%] opacity-90" style={{ background: 'linear-gradient(90deg, transparent, rgb(var(--c-mint) / 0.75), transparent)' }} />
            )}
            {/* the traveller — a comet of light that runs to the active node (CSS, SSR-safe).
                Sized up so the "current" reads at a glance, not only on close inspection. */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-[7px] h-[4px] w-[15%] -translate-x-1/2 -translate-y-px motion-reduce:!transition-none"
              style={{
                left: `calc(6.25% + ${active * 12.5}%)`,
                background: `radial-gradient(closest-side, rgba(${s.rgb},1), rgba(${s.rgb},0) 62%)`,
                filter: 'blur(1px)',
                mixBlendMode: 'screen',
                transition: `left 0.55s ${EASE_CSS}, background 0.55s ease`,
              }}
            />
            <div className="relative grid grid-cols-8 pt-[2px]">
              {STAGES.map((st, i) => {
                const on = i === active
                const pre = i === hovered && i !== active
                return (
                  <button
                    key={st.n}
                    ref={(el) => { btnRefs.current[i] = el }}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-label={st.area}
                    tabIndex={on ? 0 : -1}
                    onClick={() => commit(i)}
                    onMouseEnter={() => queueHover(i)}
                    onFocus={() => queueHover(i)}
                    className="group relative flex min-h-[44px] flex-col items-center px-2 py-1 text-center outline-none focus-visible:!outline-none"
                  >
                    {/* fixed dot row — the node sits on the rail (the keel) */}
                    <span className="relative grid h-[14px] w-full place-items-center">
                      {/* seat ring — every node sits in a faint setting */}
                      <span aria-hidden className="absolute h-[14px] w-[14px] rounded-full transition-all duration-200" style={{ border: `1px solid rgba(${st.rgb},${on ? 0.5 : pre ? 0.35 : 0.18})` }} />
                      {/* active aura — wide soft bloom (opacity only) */}
                      <span aria-hidden className="absolute h-[28px] w-[28px] rounded-full blur-[6px] transition-opacity duration-300" style={{ background: `radial-gradient(closest-side, rgba(${st.rgb},0.5), rgba(${st.rgb},0) 70%)`, opacity: on ? 1 : 0 }} />
                      {/* active halo + inner ring — a double setting */}
                      <span aria-hidden className="absolute h-[22px] w-[22px] rounded-full transition-opacity duration-300" style={{ border: `1px solid rgba(${st.rgb},0.55)`, boxShadow: `0 0 18px 1px rgba(${st.rgb},0.5)`, opacity: on ? 1 : 0 }} />
                      <span aria-hidden className="absolute h-[15px] w-[15px] rounded-full transition-opacity delay-75 duration-300" style={{ border: `1px solid rgba(${st.rgb},0.35)`, opacity: on ? 1 : 0 }} />
                      {/* one-shot validation pulse, fired on each commit (CSS) */}
                      {on && (
                        <span key={`pulse-${active}`} aria-hidden className="motion-reduce:hidden absolute h-[14px] w-[14px] rounded-full" style={{ border: `1px solid rgba(${st.rgb},0.6)`, animation: 'pulseRing 0.62s cubic-bezier(0.16,1,0.3,1) both' }} />
                      )}
                      {/* Keyboard focus ring (replaces the global mint outline).
                          Was hardcoded rgba(255,255,255,0.6): white on the light
                          canvas (#F2F5F9) and on white cards measured ~1.05:1 —
                          invisible, so all seven stage buttons had no visible
                          focus on one of two shipped themes (WCAG 2.4.7).
                          --focus exists for exactly this and flips with theme. */}
                      <span aria-hidden className="absolute h-[21px] w-[21px] rounded-full opacity-0 transition-opacity group-focus-visible:opacity-100" style={{ boxShadow: '0 0 0 2px var(--focus)' }} />
                      {/* the jewel core — glass highlight + glow */}
                      <span
                        aria-hidden
                        className="block rounded-full transition-all duration-200"
                        style={{
                          width: on ? '12px' : pre ? '8px' : '6px', height: on ? '12px' : pre ? '8px' : '6px',
                          background: `radial-gradient(circle at 50% 35%, rgba(255,255,255,${on ? 0.8 : 0.55}), rgba(255,255,255,0) 42%), rgba(${st.rgb},${on ? 1 : pre ? 0.9 : 0.6})`,
                          boxShadow: on ? `0 0 16px rgba(${st.rgb},0.9)` : pre ? `0 0 9px rgba(${st.rgb},0.55)` : 'none',
                        }}
                      />
                    </span>
                    {/* glass waypoint tile — the label sits inside a translucent lozenge that
                        shimmers on hover and is lit-from-within when active. Rail meets the tile
                        at its top edge (the keel). The stage number makes the horizon read as a
                        sequenced instrument and ties each tile to its console readout (01 · …). */}
                    {/* stem — the §2 grammar: the chip hangs from its jewel */}
                    <span
                      aria-hidden
                      className="block h-4 w-px"
                      style={{ background: `linear-gradient(to bottom, rgba(${st.rgb},${on ? 0.8 : 0.4}), rgba(${st.rgb},0.1))`, transition: 'background 0.3s ease' }}
                    />
                    {/* the §2 chip, made selectable: one size, no numbers —
                        the two lifecycle figures share one visual language */}
                    <span
                      className="lc-chip flex h-[42px] w-full items-center justify-center px-2 transition-[border-color,box-shadow] duration-300"
                      style={{
                        ['--rgb' as string]: st.rgb,
                        borderColor: on ? `rgba(${st.rgb},0.55)` : undefined,
                        boxShadow: on
                          ? `inset 0 1px 0 0 rgba(255,255,255,0.12), inset 0 -22px 30px -24px rgba(${st.rgb},0.72), 0 0 26px -6px rgba(${st.rgb},0.4), 0 10px 30px -16px rgb(var(--shadow-rgb) / 0.8)`
                          : undefined,
                      } as React.CSSProperties}
                    >
                      <span className={`font-serif text-[0.95rem] leading-tight transition-colors duration-200 ${on ? 'text-ink' : pre ? 'text-ink' : 'text-ink-2 group-hover:text-ink'}`}>
                        {st.area === 'Underwriting support' ? 'Underwriting' : st.area}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </Reveal>

      {/* ===== mobile — vertical current (tap to select) ===== */}
      <div className="relative mt-12 lg:hidden" role="tablist" aria-label="Lending lifecycle stages" onKeyDown={onKey}>
        <div aria-hidden className="absolute bottom-5 left-[5px] top-5 w-px" style={{ background: 'linear-gradient(180deg, rgb(var(--c-cyan) / 0.7), rgb(var(--c-mint) / 0.7))' }} />
        <div className="flex flex-col">
          {STAGES.map((st, i) => {
            const on = i === active
            return (
              <button
                key={st.n}
                ref={(el) => { btnRefs.current[i] = el }}
                type="button"
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                onClick={() => commit(i)}
                className="relative flex items-center py-3.5 pl-8 text-left outline-none focus-visible:bg-ink/[0.02]"
              >
                <span aria-hidden className="absolute left-0 top-1/2 block -translate-y-1/2 rounded-full transition-all" style={{ width: on ? '11px' : '7px', height: on ? '11px' : '7px', background: on ? `rgb(${st.rgb})` : `rgba(${st.rgb},0.5)`, boxShadow: on ? `0 0 12px rgba(${st.rgb},0.9)` : 'none' }} />
                <span className={`font-serif text-[1.2rem] leading-tight transition-colors ${on ? 'text-ink' : 'text-ink-3'}`}>{st.area}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ===== the stack: console → oversight, one current down the left ===== */}
      <div className="relative mt-12 pl-7 sm:pl-9">
        {/* the vertical current, tracking the active stage → resolving at the gold boundary */}
        <span
          aria-hidden
          className="absolute bottom-2 left-[5.5px] top-2 w-px motion-reduce:!transition-none"
          style={{ background: `linear-gradient(180deg, rgb(${s.rgb}) 0%, rgba(${GOLD}, var(--accent-mid)) 100%)`, transition: 'background 600ms ease' }}
        />

        {/* ---- console — the runtime surface ---- */}
        <Reveal delay={0.16}>
          <div className="relative">
            <span aria-hidden className="absolute -left-[27px] top-[5px] sm:-left-[35px]"><Node rgb={s.rgb} /></span>
            <div
              className="relative overflow-hidden rounded-[20px] border p-8 md:p-10 motion-reduce:!transition-none"
              style={{
                borderColor: 'var(--hair-strong)',
                background: `radial-gradient(120% 120% at 0% 0%, rgba(${s.rgb},0.08), transparent 45%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.014)), rgb(var(--pane-rgb) / 0.8)`,
                backdropFilter: 'blur(22px) saturate(135%)', WebkitBackdropFilter: 'blur(22px) saturate(135%)',
                boxShadow: `inset 0 1px 0 0 var(--glass-thread), inset 0 -40px 80px -60px rgba(${s.rgb},0.2), 0 30px 70px -30px rgb(var(--shadow-rgb) / 0.7)`,
                transition: 'background 600ms ease, box-shadow 600ms ease',
              }}
            >
              {/* HUD — top status strip + corner ticks (the active colour signs the panel) */}
              <span aria-hidden className="pointer-events-none absolute inset-x-6 top-1 h-px" style={{ background: `linear-gradient(90deg, transparent, rgba(${s.rgb},0.4) 12%, rgba(${s.rgb},0.4) 88%, transparent)` }} />
              <span aria-hidden className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t" style={{ borderColor: `rgba(${s.rgb},0.55)` }} />
              <span aria-hidden className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-ink/[0.12]" />
              <span aria-hidden className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-ink/[0.12]" />
              <span aria-hidden className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-ink/[0.12]" />

              {/* keyed remount → CSS fade (no AnimatePresence state machine to stall) */}
              <div
                key={s.area}
                className="relative grid grid-cols-1 items-stretch gap-x-14 gap-y-10 motion-reduce:!animate-none lg:min-h-[200px] lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-y-0"
                style={{ animation: 'panelIn 0.32s cubic-bezier(0.16,1,0.3,1) both' }}
              >
                  {/* left rail — the stage identity, top-aligned so the id sits in the same place every stage */}
                  <div className="flex flex-col">
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: `rgba(${s.rgb}, var(--accent-mid))` }}>
                      {s.n} · {s.area}
                    </p>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-3">{s.role}</p>
                    <p className="mt-6 max-w-[15ch] font-serif text-display-3 text-ink">
                      {s.impact}
                    </p>
                  </div>

                  {/* right field — operations as titled columns of glass chips. Every group is
                      one column of exactly 3 chips, so 2-group and 3-group stages reserve the
                      SAME height (identical card); the group count only changes the column count
                      (horizontal). Names never wrap: wide columns + a 14/15px floor. */}
                  <div className={`grid gap-x-5 gap-y-8 self-start ${s.groups.length === 3 ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                    {s.groups.map((g, gi) => (
                      <div key={g.label} className="flex flex-col motion-reduce:!animate-none" style={{ animation: `cellIn 0.45s cubic-bezier(0.16,1,0.3,1) ${gi * 70}ms both` }}>
                        {/* column header */}
                        <div className="flex items-center gap-2">
                          <span aria-hidden className="h-1 w-1 shrink-0 rounded-full" style={{ background: `rgb(${s.rgb})`, boxShadow: `0 0 8px rgba(${s.rgb},0.7)` }} />
                          <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: `rgba(${s.rgb}, var(--accent-mid))` }}>{g.label}</p>
                        </div>
                        <span aria-hidden className="mt-2 h-px w-full rounded-full" style={{ background: `linear-gradient(90deg, rgba(${s.rgb},0.5), transparent)` }} />
                        {/* the glass chips */}
                        <div className="mt-3.5 flex flex-col gap-2">
                          {g.items.map((name) => (
                            <div key={name} className="op-chip" style={{ ['--rgb' as string]: s.rgb } as React.CSSProperties}>
                              <span aria-hidden className="op-chip__edge" />
                              <span className={`block font-sans leading-[1.2] tracking-[-0.005em] text-ink text-[14px]`} style={{ whiteSpace: 'nowrap' }}>{name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* ---- oversight (the riverbed, gold) ---- */}
        <Reveal delay={0.2}>
          <div className="relative mt-12">
            <span aria-hidden className="absolute -left-[27px] top-[5px] sm:-left-[35px]"><Node rgb={GOLD} /></span>
            <div
              className="relative overflow-hidden rounded-[20px] border p-8 md:p-10"
              style={{
                borderColor: 'var(--ctl-brd)',
                background: `radial-gradient(130% 120% at 50% 0%, rgba(${GOLD},0.10) 0%, transparent 55%), linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.012)), rgb(var(--pane-rgb) / 0.8)`,
                backdropFilter: 'blur(22px) saturate(135%)', WebkitBackdropFilter: 'blur(22px) saturate(135%)',
                boxShadow: `inset 0 1px 0 0 rgba(${GOLD},0.22), 0 24px 60px -24px rgb(var(--shadow-rgb) / 0.6)`,
              }}
            >
              {/* gold horizon scanline — signs the band as the oversight layer */}
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, rgba(${GOLD},0.35), transparent)` }} />

              {/* thesis — single column, headline runs wide and confident */}
              <p className="font-mono text-[11px] uppercase tracking-[0.22em]" style={{ color: `rgba(${GOLD}, var(--accent-mid))` }}>The oversight layer</p>
              <h3 className="mt-3 max-w-[26ch] font-serif text-display-3 text-ink">
                The AI runs the work. Your people run the bank.
              </h3>
              <p className="mt-5 max-w-[60ch] font-sans text-body-lg leading-relaxed text-ink-2">
                Everything above runs on the record, monitored and evidenced. KrimOS proves what happened.{' '}
                <span style={{ color: `rgb(${GOLD})` }}>The credit decision stays yours.</span>
              </p>

              {/* divider → the coverage areas KrimOS runs, shown equally */}
              <div className="mt-9 grid grid-cols-2 gap-x-10 gap-y-8 border-t pt-8 sm:grid-cols-3" style={{ borderColor: `rgba(${GOLD},0.16)` }}>
                {OVERSIGHT.map((b, i) => (
                  <div key={b.name} className="motion-reduce:!animate-none" style={{ animation: `cellIn 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 50}ms both` }}>
                    <span aria-hidden className="block h-[3px] w-8 rounded-full" style={{ background: `rgba(${GOLD},0.6)` }} />
                    <p className="mt-4 font-serif text-[1.15rem] leading-tight text-ink">{b.name}</p>
                    <p className="mt-2 font-sans text-[13px] leading-relaxed text-ink-2">{b.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </Section>
  )
}
