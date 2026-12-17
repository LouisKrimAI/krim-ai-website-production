/**
 * Core library — Section · Eyebrow · GlassCard · Stat · CTA.
 * Server-safe (no client hooks); motion lives in Reveal.tsx.
 * Grammar: mint = validated/learned · cyan = proposed/thinking · gold = exception.
 */

import Link from 'next/link'

// ---------------------------------------------------------------- Section

export function Section({
  id,
  children,
  className = '',
  // kept for API compatibility; section dividers (thin rules) are intentionally
  // gone — separation is carried by vertical rhythm alone.
  hairline: _hairline = false,
  pad = 'default',
  well = false,
}: {
  id?: string
  children: React.ReactNode
  className?: string
  hairline?: boolean
  /** Vertical rhythm. 'tight' binds a section to the one above it (they read as
   *  one argument); 'air' opens an act boundary. Default is unchanged. */
  pad?: 'default' | 'tight' | 'air' | 'tight-top' | 'air-top'
  /** Sits the backdrop ring back behind the section's content. Use where small
   *  text or card faces sit over the ring's bright strokes. */
  well?: boolean
}) {
  const Y = {
    default: ['var(--section-y)', 'var(--section-y)'],
    tight: ['var(--section-y-tight)', 'var(--section-y-tight)'],
    air: ['var(--section-y-air)', 'var(--section-y-air)'],
    'tight-top': ['var(--section-y-tight)', 'var(--section-y)'],
    'air-top': ['var(--section-y-air)', 'var(--section-y)'],
  } as const
  const [top, bottom] = Y[pad]
  return (
    <section
      id={id}
      className={`scroll-mt-16 ${well ? 'relative' : ''} ${className}`}
      style={{ paddingTop: top, paddingBottom: bottom }}
    >
      {well && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(76% 62% at 50% 50%, rgb(var(--pane-rgb) / 0.86) 0%, rgb(var(--pane-rgb) / 0.5) 62%, transparent 85%)' }}
        />
      )}
      <div className="mx-auto max-w-site px-6 md:px-10">{children}</div>
    </section>
  )
}

// ---------------------------------------------------------------- Eyebrow

export function Eyebrow({
  children,
  tone = 'dim',
  className = '',
}: {
  children: React.ReactNode
  tone?: 'mint' | 'gold' | 'cyan' | 'dim'
  className?: string
}) {
  const tones = {
    mint: 'text-mint',
    gold: 'text-gold',
    cyan: 'text-cyan',
    dim: 'text-ink-3',
  } as const
  return (
    <p className={`font-mono text-eyebrow uppercase ${tones[tone]} ${className}`}>{children}</p>
  )
}

// ---------------------------------------------------------------- GlassCard

export function GlassCard({
  children,
  className = '',
  accent = false,
  hover = false,
}: {
  children: React.ReactNode
  className?: string
  /** the one mint-edged accent card per view — use once */
  accent?: boolean
  /** luminous hover lift, for cards that are links/doors */
  hover?: boolean
}) {
  return (
    <div
      className={`glass ${hover ? 'lume' : ''} ${className}`}
      style={accent ? { borderColor: 'rgb(var(--c-mint) / 0.45)' } : undefined}
    >
      {children}
    </div>
  )
}

// ---------------------------------------------------------------- CTA

export function CTA({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}) {
  if (variant === 'primary') {
    return (
      <Link
        href={href}
        className={`inline-flex min-h-12 items-center justify-center rounded bg-cta px-7 font-sans text-cta text-on-cta ring-1 ring-[color:var(--cta-ring)] transition-all duration-fast ease-standard hover:bg-cta-hover hover:-translate-y-0.5 active:translate-y-0 active:bg-cta-active motion-reduce:hover:translate-y-0 ${className}`}
      >
        {children}
      </Link>
    )
  }
  // Secondary — a classy outlined mint pill, so it reads as a deliberate action
  // and pairs with the filled primary. The SHAPES differ on purpose (filled
  // rectangle vs outlined pill); the SIZE must not. Both carry `text-cta` and
  // `min-h-12`, because they sit side by side in every hero and closing block
  // and were previously 15px/14.5px and ~46px/~43px tall — half a pixel and
  // three pixels apart, on every page. 48px also clears the 44px tap floor.
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[color:var(--cta-outline)] bg-mint/[0.05] px-6 font-sans text-cta text-ink transition-all duration-fast ease-standard hover:-translate-y-0.5 hover:border-[color:var(--cta-ring)] hover:bg-mint/[0.10] hover:shadow-[var(--lift-2)] active:translate-y-0 motion-reduce:hover:translate-y-0 ${className}`}
    >
      <span>{children}</span>
      <span aria-hidden className="text-mint transition-transform duration-fast group-hover:translate-x-1">→</span>
    </Link>
  )
}
