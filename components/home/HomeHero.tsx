'use client'

/**
 * HomeHero — the first-load choreography, tuned to the v5 Woven Ring
 * (T_END = 8.5 s): cloud → grand spiral → temari orb → ring.
 *
 * Design (MoE synthesis, 2026-07-15; line 3 split 2026-12-01): a four-line
 * serif monument — "Sovereign" / "Superintelligence" / "for Safe Autonomy" —
 * vertically matched to the ring's round frame.
 *
 * Owner decision 2026-12-01: the hero names lending, by scoping the shipped
 * phrase rather than replacing it. The preposition is load-bearing. "Autonomy
 * IN lending" = the system is autonomous, operating within lending. "Autonomy
 * OF lending" would say the lending itself is autonomous, which is a step from
 * "autonomous lending" — and the full autonomous lending stack is DIRECTION
 * only (WORLD-LENDING-MODEL-THESIS §190), with credit approval and pricing
 * still the institution's (krim-content.md:183). Do not change "in" to "of".
 *
 * Rejected on the way here, so nobody retries them: "for Safe Lending" and
 * "Safe Lending Automation" (the rendered line reads "for Safe Lending", and
 * "safe lending" is prudential language the docs bar in three places);
 * "for Autonomous Lending" (claims autonomous underwriting); "for Safe
 * Agentic Lending Operations" (defensible, but POSITIONING §3 is titled
 * "own provable, not agentic", and "Lending" sat inside the phrase "Safe"
 * governs). The gradient lives ONLY on the middle
 * word, which sits over the ring's dark hollow (white lines take the thread
 * belts above/below — that's the contrast logic). A canvas-coloured halo
 * (theme-aware via --c-ground; see .hero-lift) holds the serif against the
 * moving threads. The subline
 * hangs from a glowing mint tick — mint appears once, as a woven thread,
 * never as link-coloured text; its payoff line resolves to white via
 * luminance + weight.
 *
 * Beats (fast one-by-one cascade, riding the DARKENING center after the orb
 * zenith so contrast climbs through every reveal): logo 4.1 s on the zenith
 * (top-left, off the hot core) → h1 lines 5.6 / 6.05 / 6.5 s → subline 7.1 s
 * The headline and choreography are fixed; only the subline is a prop, so a
 * comparison build can try different product copy without touching the hero.
 * → CTAs 7.7 s. Full stack home at 8.7 s, settling just as the ring resolves
 * (8.5 s) — the text arrives and the ring closes the frame together. No
 * centered logo — the brand is held by the top-left mark, pinned at the
 * exact SiteHeader position, handing off as SiteHeader fades in on scroll.
 *
 * Reduced motion / in-site navigation: everything is immediately visible.
 */

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import KrimLogoAnimated from '../KrimLogoAnimated'
import { CTA } from '../ui'
import { isFreshArrival } from '@/lib/arrival'

const OUT_SOFT = [0.16, 1, 0.3, 1] as const
// easeOutCubic — no front-loaded jump; paired with long durations + a blur-in,
// the text condenses softly out of the backdrop instead of switching on
const EASE_BLOOM = [0.33, 1, 0.68, 1] as const
const DEMO_HREF = '/contact'

export default function HomeHero({
  subline = 'All-in-one agent solutions for lending services',
  sublineDetail,
}: {
  /** The italic serif line under the KrimOS signature. Defaults to the live
   *  homepage's own copy, so /(the Global and regional homepages) are
   *  untouched; the comparison build at /home-v2 passes its own. */
  subline?: string
  /** Optional second, quieter line beneath it — used where the subline carries
   *  the category and the detail carries the mechanism. */
  sublineDetail?: string
} = {}) {
  const reduce = useReducedMotion()
  const [settled] = useState(() => typeof window !== 'undefined' && !isFreshArrival())
  const disabled = !!reduce || settled

  // Logo: delayed on fresh arrival so it appears at the temari orb's glow
  // zenith (~4.1–4.3 s). Non-fresh arrivals and reduced-motion: immediately.
  const [logoReady, setLogoReady] = useState(
    () => typeof window !== 'undefined' && !isFreshArrival()
  )
  const [scrolledPast, setScrolledPast] = useState(
    () => typeof window !== 'undefined' && window.scrollY > window.innerHeight * 0.5
  )

  // PHONE TIMING — owner decision 2026-12-02, "fast on phones only".
  // Measured on a production build: mobile LCP was 9,096ms (median, N=5) on /
  // and 9,064ms on /in, because the h1 sits at opacity 0 until 5.6s and LCP
  // ignores invisible elements. Desktop measured 224ms and keeps the full
  // cinematic cascade. CLS was 0.0000 everywhere, so the four-line h1 is not
  // implicated — this is purely the delay.
  //
  // HYDRATION: client-only initialiser, same shape as `settled` above. It must
  // only ever feed `transition` and the logo timeout — NEVER `initial`, or the
  // server's hidden state and the client's first render diverge (React #418).
  const [phone] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768)
  const DELAY = phone ? 0.25 : 1
  const DUR = phone ? 0.6 : 1

  // Disarm the CSS failsafe as soon as we hydrate: it exists only for the
  // JS-never-ran case. If left armed it fires at 9.6s on every element —
  // forcing compositor layers up and (at ~10.5s, fill-forwards) back down,
  // which re-rasterizes all the hero text at once: a visible "refresh"
  // moment right after the choreography settles.
  const [jsLive, setJsLive] = useState(false)
  useEffect(() => { setJsLive(true) }, [])

  useEffect(() => {
    if (logoReady) return
    const t = setTimeout(() => setLogoReady(true), 4100 * DELAY)
    return () => clearTimeout(t)
  }, [logoReady, DELAY])

  useEffect(() => {
    const handler = () => setScrolledPast(window.scrollY > window.innerHeight * 0.5)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const logoVisible = logoReady && !scrolledPast

  // soft-materialize helper: a long gentle fade + rise + blur-in, so each
  // element condenses out of the backdrop's mist instead of switching on.
  // Drift scales DOWN with element size (subline 10, CTAs 8).
  // HYDRATION RULE: `initial` must NOT branch on client-only state (settled /
  // useReducedMotion) — the server always renders the hidden state, and a
  // diverging first client render throws React #418 for returning and
  // reduced-motion visitors. Disabled clients skip the choreography via the
  // zero-duration transition instead: one imperceptible frame, then crisp.
  const f = (delay: number, duration = 1.4, y = 10) => ({
    initial: { opacity: 0, y, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: disabled
      ? { duration: 0 }
      : { duration: duration * DUR, delay: delay * DELAY, ease: EASE_BLOOM },
  })
  // headline lines: slightly deeper blur + a micro-scale (0.995→1) so the big
  // serif blooms into focus with real weight — GPU/paint only, no layout
  const fH = (delay: number, duration = 1.5) => ({
    initial: { opacity: 0, y: 10, scale: 0.995, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
    transition: disabled
      ? { duration: 0 }
      : { duration: duration * DUR, delay: delay * DELAY, ease: EASE_BLOOM },
  })

  return (
    <>
      {/* top-left logo — outer div is the same fixed full-width shell as SiteHeader,
          max-w-site centering ensures pixel-perfect overlap on any screen width */}
      <div className="pointer-events-none fixed left-0 right-0 top-0 z-[45]">
        <motion.div
          className="mx-auto flex h-16 max-w-site items-center px-6 md:px-10"
          // initial always matches the SSR state (hidden); `animate` takes over
          // post-mount, so disabled clients snap via the duration-0 transition
          initial={{ opacity: 0 }}
          animate={{ opacity: logoVisible ? 1 : 0 }}
          transition={disabled ? { duration: 0 } : { duration: 0.9, ease: OUT_SOFT }}
        >
          {/* pointer events live on the LOGO, never on the row. The row is a
              full-width fixed bar at z-45: with `auto` on it, it swallowed every
              click along the top of the page, including the region switcher's
              menu in the header beneath it. */}
          <Link
            href="/"
            aria-label="Krim — home"
            style={{ pointerEvents: logoVisible ? 'auto' : 'none' }}
          >
            <KrimLogoAnimated className="h-[26px] w-auto" />
          </Link>
        </motion.div>
      </div>

      {/* hero — Woven Ring is the backdrop. data-hero-js disarms the CSS
          failsafe (globals.css) once hydration is alive — framer owns the
          reveal from here, and the failsafe animation must never run on top
          of it (it causes a visible re-raster after settle). */}
      <section
        className="relative z-10 flex min-h-[92vh] items-center"
        data-hero-js={jsLive || undefined}
      >
        <div className="mx-auto w-full max-w-site px-6 md:px-10">
          <div className="mx-auto flex max-w-[860px] flex-col items-center text-center">

            {/* headline — a three-line serif monument. Uniform size (the copy
                sculpts the silhouette: 9ch / 17ch / 19ch); the gradient lives
                ONLY on "Superintelligence", which sits over the ring's dark
                hollow — the white lines take the thread belts above and below.
                The two-layer halo is the CANVAS colour (#02060a), so it reads
                as the ring dimming behind the glyphs, never a grey drop-shadow.
                .hero-failsafe (globals.css) force-reveals everything via CSS
                after the choreography window (JS-off / failed chunk). */}
            {/* The anchor leads: the three-line monument — the carved word over
                the ring's dark hollow, white lines on the thread belts. */}
            <h1 className="font-serif text-[clamp(2.15rem,6.2vw,5.25rem)] leading-[1.03] tracking-[-0.025em] text-ink">
              <motion.span
                className="hero-failsafe block hero-lift"
                {...fH(5.6)}
              >
                Sovereign
              </motion.span>
              <motion.span className="hero-failsafe block text-grad-carved" {...fH(6.05)}>
                Superintelligence
              </motion.span>
              {/* Reverted to three lines 2026-12-07 at the owner's request.
                  A fourth line, "in Lending", ran here from 2026-12-01; it
                  shared this line's 6.5 delay rather than taking its own, so
                  removing it changes the copy and nothing in the choreography.
                  If it ever comes back, give it {...fH(6.5)} again — a fourth
                  beat would lengthen the sequence and split the clause
                  mid-reveal. */}
              <motion.span
                className="hero-failsafe block hero-lift"
                {...fH(6.5)}
              >
                for Safe Autonomy
              </motion.span>
            </h1>

            {/* the product, given its own space beneath the anchor: KrimOS as
                an upright serif signature hanging from the mint tick, with the
                cursive tagline beneath it. Dark under-halos keep both legible
                over the moving threads. Copy is user-locked. */}
            <motion.div className="hero-failsafe mt-9 flex flex-col items-center" {...f(7.1, 1.5, 10)}>
              <span
                aria-hidden
                className="block h-px w-12 bg-gradient-to-r from-transparent via-mint to-transparent shadow-[0_0_12px_0_rgb(var(--c-mint)_/_0.45)]"
              />
              <p className="mt-6 font-serif text-[clamp(1.7rem,3vw,2.3rem)] leading-none tracking-[0.01em] text-grad-carved-green">
                KrimOS
              </p>
              <p className="mx-auto mt-3 max-w-[46ch] font-serif italic text-[clamp(1.15rem,2.1vw,1.5rem)] leading-[1.5] text-ink-2 hero-lift-sub">
                {subline}
              </p>
              {sublineDetail && (
                // text-balance: this optional line is unused on the homepage
                // since the 2026-12-07 hero revert, but any caller that passes
                // one gets a sane wrap. Measured on the line that used to sit
                // here: unbalanced it broke at <=375 as "... co-workers, under /
                // your control.", orphaning a preposition from its own phrase.
                // Balanced it breaks at the comma, and it is a no-op at every
                // width where the line fits.
                // Safe here despite the usual balance trap (the box keeps its
                // max-content measure while the lines render shorter) because
                // text-align: center is inherited, so the short lines centre.
                <p className="mx-auto mt-4 max-w-[54ch] text-balance font-sans text-body leading-relaxed text-ink-2 hero-lift-sub">
                  {sublineDetail}
                </p>
              )}
            </motion.div>

            {/* CTAs — one action unit (tight gap binds primary + ghost) */}
            <motion.div
              className="hero-failsafe mt-10 flex flex-wrap items-center justify-center gap-4"
              {...f(7.6, 1.4, 8)}
            >
              <CTA href={DEMO_HREF}>Book a demo</CTA>
              <CTA href="/krimos" variant="secondary">
                Explore KrimOS
              </CTA>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  )
}
