'use client'

/**
 * Reveal — the site's one scroll-entrance: a gentle 16px rise into place on
 * --ease-out-soft, once, when ~18% visible. NO opacity fade — glass cards hold
 * their transparency as they enter (no "solidifying" on scroll-in), per the
 * fixed-opacity direction. GPU-only (transform). Reduced motion: instant. Pair
 * with a per-item `delay` (e.g. i * 0.08) so cards arrive one after another.
 */

import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

export default function Reveal({
  children,
  delay = 0,
  className = '',
  ground = false,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  /**
   * Quiet the living backdrop behind this block's copy (HOUSE-STYLE §15).
   * Nothing is drawn on top of the words: the ring is faded in their shape by
   * a drop-shadow field on the typographic children — never on this wrapper,
   * which would create a Backdrop Root and silently disable `backdrop-filter`
   * on any glass inside it. Use it on header blocks and bare runs of copy —
   * never on a grid of cards, which hold themselves, and never inside a `well`
   * Section, which is the same idea at section scale.
   */
  ground?: boolean
}) {
  const reduce = useReducedMotion()
  return (
    // HYDRATION RULE: `initial` must not branch on useReducedMotion — the hook
    // is false during SSR and true on a reduced-motion client's first render,
    // so `initial={reduce ? false : ...}` mismatches the server style (React
    // #418). The server always renders the 16px offset; reduced-motion clients
    // snap to place via the zero-duration transition instead.
    <motion.div
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={reduce ? { duration: 0 } : { duration: 0.7, ease: EASE, delay }}
      className={ground ? `krim-ground ${className}` : className}
    >
      {children}
    </motion.div>
  )
}
