'use client'

/**
 * LayerExplorer — the KrimOS layers in the live PlatformExplorer design, which
 * the owner singled out ("this layout for the KrimOS layers was really quite
 * good… use this design but with the layers we have decided").
 *
 * What changed from the live version: the six decided layers in DECK order,
 * grouped the way the stack is actually read — the ways in, the core, the
 * foundation — with Kovida at the foundation carrying gold, the colour it holds
 * everywhere else on the site. Two bullets per layer, not three, so the panel
 * holds its height with six rows in the rail.
 *
 * Claims: no one-click pause or rollback, no language count, and nothing that
 * says "every action" unqualified.
 *
 * NOTE (corrected 2026-12-15): this block used to say the "500+" action count
 * "overstates the build". That is no longer true and was never a reason to strip
 * it from elsewhere -- krim-content.md:8 is a dated [DECISION] (2026-06) sourcing
 * 500+ primitives across 20+ domains to the platform capabilities export on
 * origin/main, and it ships on /krimos and /krimos/kriya. This component still
 * omits the count, but that is an editorial choice about the homepage's register,
 * NOT a claim that the figure is unsupported. Do not cite this comment as grounds
 * for removing the count from a product page.
 */

import { Fragment, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

type Layer = {
  key: string
  name: string
  tag: string
  summary: string
  points: string[]
  href: string
  /** the layer's own hue; the foundation reads gold, the rest mint */
  rgb?: string
}

const GOLD = 'var(--gold-rgb)'

const LAYERS: Layer[] = [
  {
    key: 'kula',
    name: 'Kula',
    tag: 'For your teams',
    summary: 'The twin your people talk to.',
    points: [
      'Ask in plain language; the plan comes back for your sign-off.',
      'It lives in Kupa Desk: every queue, call and SLA on one screen.',
    ],
    href: '/krimos/kula',
  },
  {
    key: 'kira',
    name: 'Kira',
    tag: 'For your customers',
    summary: 'The advisor your borrowers talk to.',
    points: [
      'One thread from application to payoff, in their own language.',
      'Hands to a person, with the full file, when it matters.',
    ],
    href: '/kira',
  },
  {
    key: 'karta',
    name: 'Karta',
    tag: 'The co-workers',
    summary: 'The AI co-workers that do the lending work.',
    points: [
      'Across the lifecycle, from acquisition through to closure.',
      'They finish the work themselves. Credit decisions stay yours.',
    ],
    href: '/krimos/karta',
  },
  {
    key: 'kendra',
    name: 'Kendra',
    tag: 'The engine & the gate',
    summary: 'The engine every co-worker runs on, and the gate they clear.',
    points: [
      'Deny by default: nothing a co-worker proposes runs uncleared.',
      'One sealed record: what ran, why, and under which rule.',
    ],
    href: '/krimos/kendra',
  },
  {
    key: 'kriya',
    name: 'Kriya',
    tag: 'The action library',
    summary: 'The permitted moves every workflow is built from.',
    points: [
      'Credit-native actions, each one compliance-encoded.',
      'Rules travel with the action: change once, live everywhere.',
    ],
    href: '/krimos/kriya',
  },
  {
    key: 'kovida',
    name: 'Kovida',
    tag: 'The world lending model',
    summary: 'The model every decision teaches.',
    points: [
      'One connected model of how your lending actually behaves.',
      'Every recorded outcome feeds it, inside your own walls.',
    ],
    href: '/research/world-lending-model',
    rgb: GOLD,
  },
]

// Deck order, read top to bottom: where people meet it, what does the work,
// and the model underneath it all.
const GROUPS = [
  { label: 'The ways in', keys: ['kula', 'kira'] },
  { label: 'The core', keys: ['karta', 'kendra', 'kriya'] },
  { label: 'The foundation', keys: ['kovida'] },
] as const

const EASE = [0.16, 1, 0.3, 1] as const

export default function LayerExplorer() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState('karta')
  const layer = LAYERS.find((l) => l.key === active) ?? LAYERS[0]

  return (
    <div className="mx-auto w-full max-w-[1040px]">
      {/* SSR discovery floor: the detail panel mounts only the active layer, so
          every layer's substance is server-rendered here for crawlers/readers. */}
      <ul className="sr-only">
        {LAYERS.map((l) => (
          <li key={l.key}>
            {l.name} ({l.tag}): {l.summary} {l.points.join(' ')}
          </li>
        ))}
      </ul>
      {/* ---- left: selectable layer stack — responsive layout ---- */}
      <div className="grid gap-5 lg:grid-cols-[300px_1fr] lg:gap-7">
        <div className="flex flex-col gap-1.5 lg:h-[468px]" role="tablist" aria-label="The KrimOS platform layers">
        {GROUPS.map((g, gi) => (
          <Fragment key={g.label}>
            {/* group label — the stack reads: the engine, then the ways in.
                aria-hidden: the per-tab tag already orients screen readers, so
                the tablist owns only tabs. */}
            <p
              aria-hidden="true"
              className={`px-1 font-mono text-label-micro uppercase text-ink-3 ${gi > 0 ? 'pt-2.5' : ''}`}
            >
              {g.label}
            </p>
            {g.keys.map((key) => {
              const l = LAYERS.find((x) => x.key === key)!
              const isActive = l.key === active
              const rgb = l.rgb ?? 'var(--mint-rgb)'
              return (
                <button
                  key={l.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="krim-layer-detail"
                  onMouseEnter={() => setActive(l.key)}
                  onFocus={() => setActive(l.key)}
                  onClick={() => setActive(l.key)}
                  className="group relative flex min-h-11 flex-1 items-center overflow-hidden rounded-lg border px-4 py-2 text-left transition-[border-color,box-shadow] duration-300"
                  style={{
                    borderColor: isActive ? `rgba(${rgb},0.34)` : 'var(--ctl-brd)',
                    // same dark legible base as .glass — the ring stays a hint
                    background: isActive
                      ? `linear-gradient(152deg, rgba(${rgb},0.08) 0%, rgba(${rgb},0.02) 60%, rgb(var(--glass-sheen) / var(--glass-sheen-3)) 100%), rgb(var(--pane-rgb) / 0.8)`
                      : 'linear-gradient(152deg, rgb(var(--glass-sheen) / var(--glass-sheen-1)) 0%, rgb(var(--glass-sheen) / var(--glass-sheen-2)) 46%, rgb(var(--glass-sheen) / var(--glass-sheen-3)) 100%), rgb(var(--pane-rgb) / 0.8)',
                    backdropFilter: 'blur(22px) saturate(135%)',
                    WebkitBackdropFilter: 'blur(22px) saturate(135%)',
                    boxShadow: isActive
                      ? `0 1px 0 0 rgba(255,255,255,0.05) inset, 0 1px 1px 0 rgba(${rgb},0.16) inset, 0 10px 36px -20px rgba(${rgb},0.4), 0 10px 30px -18px rgb(var(--shadow-rgb) / 0.6)`
                      : '0 1px 0 0 rgba(255,255,255,0.05) inset, 0 1px 1px 0 rgba(255,255,255,0.12) inset, 0 10px 30px -18px rgb(var(--shadow-rgb) / 0.55)',
                  }}
                >
                  {/* active mint rail */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-2 left-0 w-[2px] rounded-full transition-opacity duration-300"
                    style={{ opacity: isActive ? 0.9 : 0, background: `rgb(${rgb})` }}
                  />
                  <div className="flex items-center justify-between gap-3 pl-1">
                    <span
                      className="font-serif text-display-4 leading-none transition-colors duration-300"
                      style={{ color: isActive ? 'var(--text)' : 'var(--text-2)' }}
                    >
                      {l.name}
                    </span>
                    <span
                      className="font-mono text-label-micro uppercase tracking-[0.15em] transition-colors duration-300"
                      style={{ color: isActive ? `rgb(${rgb})` : 'var(--text-3)' }}
                    >
                      {l.tag}
                    </span>
                  </div>
                </button>
              )
            })}
          </Fragment>
        ))}
      </div>

      {/* ---- right: fixed-height detail card ---- */}
      <div
        id="krim-layer-detail"
        role="tabpanel"
        className="lume glass relative overflow-hidden rounded-lg p-8 md:p-10 lg:h-[468px]"
      >
        {/* faint cyan core glow */}
        <span
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgb(var(--c-cyan) / 0.10), rgb(var(--c-cyan) / 0))' }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={layer.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
            className="relative grid h-full grid-rows-[auto_auto_1fr_auto]"
          >
            {/* tag + name */}
            <div>
              <p
                className="font-mono text-label-micro uppercase"
                style={{ color: `rgb(${layer.rgb ?? 'var(--mint-rgb)'})` }}
              >
                {layer.tag}
              </p>
              <h3 className="mt-2.5 font-serif text-display-3 text-ink">
                {layer.name}
              </h3>
            </div>

            {/* summary — fixed 2-line reserve so the bullets below always start at
                the same Y, whatever the summary length */}
            <p className="mt-4 min-h-[3.4rem] font-sans text-body-lg text-ink-2">
              {layer.summary}
            </p>

            {/* bullets */}
            <ul className="mt-6 space-y-2.5">
              {layer.points.map((p) => (
                <li key={p} className="flex gap-3 font-sans text-body text-ink-2">
                  <span
                    aria-hidden
                    className="mt-[0.55em] h-[5px] w-[5px] shrink-0 rounded-full opacity-70"
                    style={{ background: `rgb(${layer.rgb ?? 'var(--mint-rgb)'})` }}
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            {/* explore link — anchored to bottom, stylish ghost-mint pill */}
            <div className="mt-auto border-t border-ink/[0.06] pt-6">
              <Link
                href={layer.href}
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-mint/25 bg-mint/[0.04] px-5 py-2.5 font-mono text-label-micro uppercase tracking-[0.2em] text-mint/90 transition-all duration-300 hover:border-mint/55 hover:bg-mint/[0.10] hover:text-mint hover:shadow-[0_0_26px_-8px_rgb(var(--c-mint)_/_0.55)]"
              >
                Explore {layer.name}
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      </div>
    </div>
  )
}
