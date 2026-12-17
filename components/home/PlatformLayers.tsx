'use client'

/**
 * PlatformLayers — the KrimOS stack, as one elegant vertical column.
 *
 * DECK ORDER (KrimOS Introduction · "What's inside KrimOS"), top → bottom —
 * from the apps people use to the model everything rests on:
 *
 *   Kula            — the staff twin, in the Kupa Desk workspace
 *   Kira            — the advisor for your customers
 *   Karta           — the AI co-workers
 *   Kendra          — the engine, and the validation gate (Krim-Nyāya)
 *   Kriya           — the library of compliance-encoded actions
 *   Kovida          — the world lending model, the foundation (gold)
 *
 * Every part gets its OWN row (owner rule — no merged double-boxes), and the
 * stack is never described by count. Names/tags mirror components/krimos/
 * layers.ts — keep the two in step. Micro-motion (GPU-only): a signal rises
 * from the Kovida foundation up through the strata; the foundation breathes
 * gold; hover lifts a layer with a mint edge (.lume). Reduced motion settles
 * instantly.
 */

import { useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'

type Tone = 'surface' | 'operating' | 'core' | 'foundation'

type Layer = {
  key: string
  name: string
  role: string
  /** One short line for the compact variant, so the role never has to be
   *  truncated mid-sentence: the job, in five words or so. */
  short: string
  tag: string
  tone: Tone
  /** the layer's own page — every row is a doorway, so the hub needs no
   *  separate grid of links underneath */
  href: string
}

const LAYERS: Layer[] = [
  {
    key: 'kula',
    href: '/krimos/kula',
    name: 'Kula',
    role: 'The twin your staff talk to, and Kupa Desk, the one screen they supervise, configure and audit the work from.',
    short: 'Your staff twin, in plain language.',
    tag: 'FOR YOUR TEAMS',
    tone: 'surface',
  },
  {
    key: 'kira',
    href: '/kira',
    name: 'Kira',
    role: 'The advisor for your customers: every channel, one relationship, and it remembers what was said.',
    short: 'The advisor your borrowers talk to.',
    tag: 'FOR YOUR CUSTOMERS',
    tone: 'surface',
  },
  {
    key: 'karta',
    href: '/krimos/karta',
    name: 'Karta',
    role: 'The AI co-workers that run the lending lifecycle, each composed from validated primitives and held to measured outcomes.',
    short: 'Autonomous co-workers doing the work.',
    tag: 'CO-WORKERS',
    tone: 'operating',
  },
  {
    key: 'karika',
    href: '/architecture#intelligence-and-telecom',
    name: 'Karika',
    role: 'One inference engine for every workload KrimOS runs, on open weights you can swap, inside your own walls.',
    short: 'One engine behind every model.',
    tag: 'INFERENCE',
    tone: 'operating',
  },
  {
    key: 'kevat',
    href: '/architecture#intelligence-and-telecom',
    name: 'Kevat',
    role: 'The voice layer: it places and takes the calls, and bridges your staff and your customers on one line.',
    short: 'The calls, placed and taken.',
    tag: 'VOICE',
    tone: 'operating',
  },
  {
    key: 'kendra',
    href: '/krimos/kendra',
    name: 'Kendra',
    role: 'The engine that runs every co-worker, and the gate every decision must clear first: Krim-Nyāya validates before anything acts.',
    short: 'The engine and the gate.',
    tag: 'THE ENGINE & THE GATE',
    tone: 'core',
  },
  {
    key: 'kriya',
    href: '/krimos/kriya',
    name: 'Kriya',
    role: 'The library of compliance-encoded actions built for credit: 500+ in all, and every workflow is composed from them.',
    short: 'The library of allowed actions.',
    tag: 'ACTION LIBRARY',
    tone: 'operating',
  },
  {
    key: 'kovida',
    href: '/research/world-lending-model',
    name: 'Kovida',
    role: 'The world lending model at the foundation, tuned on your institution’s own recorded outcomes. Every cycle makes the next decision sharper.',
    short: 'The world lending model underneath.',
    tag: 'WORLD LENDING MODEL',
    tone: 'foundation',
  },
]

const EASE = [0.16, 1, 0.3, 1] as const

export default function PlatformLayers({
  compact = false,
}: {
  /** Compact: a narrower column, tighter rows, the role clamped to two lines
   *  and the rising-signal motion off. Used where the stack is the page's
   *  vocabulary key rather than its spectacle (the /home-v2 §5); the /krimos
   *  hub keeps the full treatment. */
  compact?: boolean
} = {}) {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<string | null>(null)

  return (
    <div className={`relative mx-auto w-full ${compact ? 'max-w-[440px]' : 'max-w-[520px]'}`}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
@keyframes krim-pl-rise {
  0%   { transform: translate3d(-50%, 0, 0) scaleY(0.6); opacity: 0; }
  8%   { opacity: 0.9; }
  46%  { transform: translate3d(-50%, calc(-1 * var(--krim-pl-travel)), 0) scaleY(1); opacity: 0.9; }
  54%  { opacity: 0; }
  100% { transform: translate3d(-50%, calc(-1 * var(--krim-pl-travel)), 0) scaleY(0.6); opacity: 0; }
}
@keyframes krim-pl-breathe {
  0%, 100% { opacity: 0.55; transform: scale(1); }
  50%      { opacity: 1; transform: scale(1.06); }
}
@keyframes krim-pl-coreline {
  0%, 100% { opacity: 0.22; }
  50%      { opacity: 0.5; }
}
@media (prefers-reduced-motion: reduce) {
  .krim-pl-signal, .krim-pl-glow, .krim-pl-coreline { animation: none !important; }
  .krim-pl-signal { opacity: 0 !important; }
  .krim-pl-glow { opacity: 0.7 !important; transform: none !important; }
}
`,
        }}
      />

      {/* rendered unconditionally for a given `compact` — RM is handled by the
          CSS media block above (hydration: SSR must match a reduced-motion
          client's tree; `compact` is a static prop, so it is safe to branch) */}
      {!compact && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-[70px] top-2 z-0"
          style={{ ['--krim-pl-travel' as string]: '540px' }}
        >
          <div
            className="krim-pl-signal absolute bottom-0 left-1/2 h-[120px] w-px"
            style={{
              background:
                'linear-gradient(to top, rgb(var(--c-gold) / 0) 0%, rgb(var(--c-cyan)) 55%, rgb(var(--c-cyan) / 0) 100%)',
              filter: 'blur(0.4px)',
              animation: 'krim-pl-rise 7.5s var(--ease-in-out, cubic-bezier(0.65,0,0.35,1)) infinite',
              willChange: 'transform, opacity',
            }}
          />
          <div
            className="krim-pl-coreline absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2"
            style={{
              background:
                'linear-gradient(to top, rgb(var(--c-gold) / 0.4) 0%, rgb(var(--c-cyan) / 0.12) 40%, rgb(var(--c-cyan) / 0) 100%)',
              animation: 'krim-pl-coreline 7.5s var(--ease-in-out, cubic-bezier(0.65,0,0.35,1)) infinite',
            }}
          />
        </div>
      )}

      <div className="relative z-10 flex flex-col gap-2.5">
        {LAYERS.map((layer, i) => (
          <LayerRow
            key={layer.key}
            layer={layer}
            index={i}
            reduce={!!reduce}
            compact={compact}
            isHover={hover === layer.key}
            onHover={setHover}
          />
        ))}
      </div>
    </div>
  )
}

function LayerRow({
  layer,
  index,
  reduce,
  compact,
  isHover,
  onHover,
}: {
  layer: Layer
  index: number
  reduce: boolean
  compact: boolean
  isHover: boolean
  onHover: (k: string | null) => void
}) {
  const isCore = layer.tone === 'core'
  const isSurface = layer.tone === 'surface'
  const isFoundation = layer.tone === 'foundation'
  const glassClass = isCore ? 'glass glass-cyan' : isSurface ? 'glass glass-mint' : 'glass'
  const accentBorder = isFoundation
    ? 'rgb(var(--c-gold))'
    : isCore
      ? 'rgb(var(--c-cyan))'
      : 'rgb(var(--c-mint))'
  const accentGlow = isFoundation
    ? 'rgb(var(--c-gold))'
    : isCore
      ? 'rgb(var(--c-cyan))'
      : 'rgb(var(--c-mint))'
  const tagColor = isFoundation
    ? { color: 'rgb(var(--c-gold) / 0.9)' }
    : isCore
      ? { color: 'rgb(var(--c-cyan))' }
      : undefined

  return (
    <motion.div
      initial={{ y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, ease: EASE, delay: index * 0.07 }}
    >
      <Link
        href={layer.href}
        aria-label={`${layer.name} — ${layer.role}`}
        className={`lume group relative block min-h-[44px] overflow-hidden rounded-lg outline-none focus-visible:!outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--focus)] ${
          compact ? 'py-4 pl-6 pr-16' : 'py-5 pl-6 pr-16 sm:px-16'
        } ${glassClass}`}
        style={isFoundation ? { borderColor: 'rgb(var(--c-gold) / 0.38)' } : undefined}
        onMouseEnter={() => onHover(layer.key)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(layer.key)}
        onBlur={() => onHover(null)}
      >
        {/* mint accent edge on hover — left rail */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-2 left-0 w-px rounded-full transition-opacity duration-300"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--mint), transparent)', opacity: isHover ? 0.9 : 0 }}
        />

        {isFoundation && (
          <>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(120% 140% at 50% 120%, rgb(var(--c-gold) / 0.16) 0%, rgb(var(--c-gold) / 0.04) 45%, rgb(var(--c-gold) / 0) 75%)',
              }}
            />
            <span
              aria-hidden
              className="krim-pl-glow pointer-events-none absolute -bottom-6 left-1/2 h-16 w-40 -translate-x-1/2 rounded-full"
              style={{
                background: 'radial-gradient(closest-side, rgb(var(--c-gold) / 0.35), rgb(var(--c-gold) / 0))',
                animation: 'krim-pl-breathe 7s var(--ease-in-out, cubic-bezier(0.65,0,0.35,1)) infinite',
                willChange: 'transform, opacity',
              }}
            />
          </>
        )}

        <div className={`relative ${compact ? 'text-left' : 'text-center'}`}>
          <div className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${compact ? '' : 'justify-center'}`}>
            <span className={`font-serif leading-none text-ink ${compact ? 'text-display-4' : 'text-article'}`}>
              {layer.name}
            </span>
            <span className="font-mono text-label-micro uppercase text-ink-3" style={tagColor}>
              {layer.tag}
            </span>
          </div>
          <p
            className={`max-w-[52ch] font-sans leading-relaxed text-ink-2 ${
              compact ? 'mt-2 text-body' : 'mx-auto mt-3 text-body'
            }`}
          >
            {compact ? layer.short : layer.role}
          </p>
        </div>

        {/* the doorway: a small arrow seated on the right edge, lighting up
            with its layer's own colour on hover/focus */}
        <span
          aria-hidden
          className="absolute right-4 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-ink/12 bg-ink/[0.03] font-serif text-[1.05rem] leading-none text-ink-3 transition-all duration-fast group-hover:translate-x-0.5 group-hover:text-ink group-focus-visible:translate-x-0.5 sm:right-5"
          style={{
            borderColor: isHover ? accentBorder : undefined,
            boxShadow: isHover ? `0 0 18px -6px ${accentGlow}` : undefined,
          }}
        >
          →
        </span>
      </Link>
    </motion.div>
  )
}
