'use client'

/**
 * SiteHeader — one banner, one sheet.
 *
 * Hovering ANY nav item opens the SAME full-width glass sheet: every site
 * destination in four columns (KrimOS · Research · Domains · Company — order
 * owned by components/nav.ts), single-line rows, no filler copy. The sheet never changes size. A mint
 * thread slides under the hovered item; the current section carries a quiet
 * mark. The sheet is a FIXED SIBLING of the header — the banner's own
 * backdrop-filter is a backdrop root, so a child's blur could never sample
 * the page behind it. Accessible: triggers open on keyboard focus and carry
 * aria-expanded; Escape / outside-click / leave (with grace) close.
 */

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import KrimLogoAnimated from './KrimLogoAnimated'
import RegionSwitcher from './RegionSwitcher'
import ThemeToggle from './ThemeToggle'
import { NAV_COLUMNS as COLUMNS, NAV_TOP as NAV } from './nav'

const OUT_SOFT = [0.16, 1, 0.3, 1] as const

const DEMO_HREF = '/contact'

export default function SiteHeader({ scrollReveal = false }: { scrollReveal?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false) // mobile sheet
  const [open, setOpen] = useState(false) // the one desktop sheet
  const [hovered, setHovered] = useState<string | null>(null) // thread position
  const headerRef = useRef<HTMLElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const reduce = useReducedMotion()
  const pathname = usePathname()
  // On the homepage the banner stays hidden over the hero and is revealed once
  // the visitor scrolls past it — OR the moment the pointer travels to the top
  // of the screen (owner rule: never fiddly; reaching for the banner shows it).
  // Elsewhere (scrollReveal=false) it's always shown.
  const [scrolled, setScrolled] = useState(!scrollReveal)
  const [peek, setPeek] = useState(false)
  const shown = scrolled || peek || open || menuOpen

  const cancelClose = () => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null }
  }
  const openSheet = (label: string) => { cancelClose(); setHovered(label); setOpen(true) }
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = setTimeout(() => { setOpen(false); setHovered(null) }, 140)
  }
  const closeNow = () => { cancelClose(); setOpen(false); setHovered(null) }

  useEffect(() => {
    if (!scrollReveal) return
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [scrollReveal])

  // Owner rule (2026-08-24): the DROP-DOWN opens whenever the pointer reaches
  // the top of the screen — on every page, hero included — with no need to
  // hover a nav label first. Wide hysteresis so nothing flickers: open at
  // ≤80px, tuck the peeked bar away past 220px, and close the sheet only once
  // the pointer is clearly below it (>520px; leaving the sheet sideways is
  // handled by its own mouseleave). Touch devices never fire mousemove, so
  // mobile behaviour is unchanged.
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (e.clientY <= 80) {
        setPeek(true)
        cancelClose()
        setOpen(true) // no column spotlight until a head is hovered
      } else {
        if (e.clientY > 220) setPeek(false)
        if (e.clientY > 520) scheduleClose()
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (!headerRef.current?.contains(t) && !panelRef.current?.contains(t)) closeNow()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeNow()
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const isCurrent = (m: string[]) => m.some((p) => pathname === p || pathname?.startsWith(p + '/'))

  return (
    <>
    {/* the animate VALUES must not branch on `reduce`: useReducedMotion is
        false during SSR and true on a reduced-motion client's first render,
        so a reduce-dependent value hydration-mismatches (React #418). The
        hidden-state y-offset is invisible (opacity 0); reduced motion is
        honoured via the zero-duration transition instead. */}
    <motion.header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-soft bg-bg/70 backdrop-blur-md"
      aria-hidden={!shown}
      initial={false}
      animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : -14 }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, ease: OUT_SOFT }}
      style={{ pointerEvents: shown ? 'auto' : 'none' }}
      onMouseLeave={scheduleClose}
    >
      <div className="mx-auto flex h-16 max-w-site items-center justify-between px-6 md:px-10">
        <Link href="/" className="flex items-center self-stretch" aria-label="Krim — home">
          <KrimLogoAnimated className="h-[26px] w-auto" />
        </Link>

        <nav className="hidden h-full items-center gap-7 lg:flex" aria-label="Primary">
          {NAV.map(({ label, href, match }) => {
            const lit = open && hovered === label
            const current = isCurrent(match)
            return (
              <div key={label} className="relative flex h-full items-center" onMouseEnter={() => openSheet(label)}>
                <Link
                  href={href}
                  className={`font-sans text-[14px] transition-colors duration-fast ${
                    lit || current ? 'text-ink' : 'text-ink-2 hover:text-ink'
                  }`}
                  aria-haspopup="true"
                  aria-expanded={open}
                  aria-controls="mega-panel"
                  onFocus={() => openSheet(label)}
                  onClick={closeNow}
                >
                  {label}
                </Link>
                {/* the mint thread, sliding under the hovered item */}
                {lit && (
                  <motion.span
                    layoutId="nav-thread"
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgb(var(--c-mint) / 0.9), transparent)',
                      boxShadow: '0 0 14px rgb(var(--c-mint) / 0.45)',
                    }}
                    transition={reduce ? { duration: 0 } : { duration: 0.3, ease: OUT_SOFT }}
                  />
                )}
                {/* quiet mark under the section the visitor is already in */}
                {!lit && current && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-2 bottom-0 h-px bg-gradient-to-r from-transparent via-mint/45 to-transparent"
                  />
                )}
              </div>
            )
          })}

          <span aria-hidden className="mx-1 h-4 w-px bg-ink/10" />

          <ThemeToggle />

          <RegionSwitcher />

          <a
            href={DEMO_HREF}
            className="rounded bg-cta px-5 py-2 font-sans text-body-sm font-medium text-on-cta ring-1 ring-[color:var(--cta-ring)] transition-colors duration-fast hover:bg-cta-hover"
          >
            Book a demo
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-ink-2 lg:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            {menuOpen ? (
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M2 5.5h16M2 10h16M2 14.5h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-soft bg-bg/95 backdrop-blur-md lg:hidden" aria-label="Primary mobile">
          <div className="mx-auto max-w-site px-6 py-5">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="pb-1 pt-3 font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3 first:pt-0">{col.title}</p>
                <Link href={col.href} onClick={() => setMenuOpen(false)} className="block py-2 pl-3 font-sans text-[15px] text-ink-2 hover:text-ink">
                  Overview
                </Link>
                {col.rows.map((r) => (
                  <Link key={r.href + r.label} href={r.href} onClick={() => setMenuOpen(false)} className="block py-2 pl-3 font-sans text-[15px] text-ink-2 hover:text-ink">
                    {r.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-1">
                <RegionSwitcher placement="up" align="left" />
                <ThemeToggle />
              </div>
              <a href={DEMO_HREF} className="inline-flex rounded bg-cta px-5 min-h-11 items-center font-sans text-[14px] font-medium text-on-cta ring-1 ring-[color:var(--cta-ring)]">
                Book a demo
              </a>
            </div>
          </div>
        </nav>
      )}
    </motion.header>

    {/* ---- the sheet: every destination, one glass pane, one constant size.
            Fixed sibling of the header (its backdrop-filter would otherwise
            block the blur). ---- */}
    <div id="mega-panel" ref={panelRef} className="pointer-events-none fixed inset-x-0 top-16 z-30 hidden lg:block">
      <AnimatePresence>
        {open && (
          <motion.div
            className="mega-glass pointer-events-auto relative overflow-hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0.15 : 0.28, ease: OUT_SOFT }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            {/* ambient tints — two pools of the house light, drifting */}
            <div aria-hidden className="mega-ambient absolute -inset-[12%]" />
            {/* luminous lower edge */}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent 4%, rgb(var(--c-mint) / 0.28) 50%, transparent 96%)' }}
            />

            <div className="relative mx-auto grid max-w-site grid-cols-4 gap-10 px-6 py-9 md:px-10">
              {COLUMNS.map((col) => {
                // one spotlight, following the pointer: hovering (or tabbing
                // into) a TOP-BAR button or a column moves the light there —
                // the top-bar thread and the column highlight share one
                // `hovered` value, since column titles and trigger labels are
                // the same strings. Two-sided: the lit column gets a glass
                // highlight card (the positive half), its three neighbours
                // dim to 60% (the negative half) — legible, never "disabled".
                const lit = hovered === col.title
                const dim = hovered != null && !lit
                return (
                <div
                  key={col.title}
                  className={`relative transition-opacity duration-300 ${dim ? 'opacity-60' : 'opacity-100'}`}
                  onMouseEnter={() => setHovered(col.title)}
                  onFocus={() => setHovered(col.title)}
                >
                  {/* the positive half of the spotlight — a soft glass card
                      seated behind the active column, so which section is
                      "lit" reads at a glance and isn't carried by dimming its
                      three neighbours alone */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute -inset-x-3 -inset-y-4 rounded-[14px] border transition-all duration-300 ${
                      lit
                        ? 'border-mint/20 bg-mint/[0.045] opacity-100 shadow-[0_0_28px_-10px_rgb(var(--c-mint)_/_0.4)]'
                        : 'border-transparent bg-transparent opacity-0'
                    }`}
                  />
                  <div className="relative">
                    <Link
                      href={col.href}
                      onClick={closeNow}
                      className={`font-mono text-label-micro uppercase tracking-[0.24em] transition-colors duration-fast ${lit ? 'text-mint' : 'text-ink-3 hover:text-mint'}`}
                    >
                      {col.title}
                    </Link>
                    <div className="mt-4 flex flex-col">
                      {col.rows.map((r) => (
                        <Link
                          key={r.href + r.label}
                          href={r.href}
                          onClick={closeNow}
                          className="group -mx-3 rounded-[8px] px-3 py-[7px] transition-colors duration-fast hover:bg-ink/[0.045]"
                        >
                          <span className="font-sans text-[14px] text-ink transition-colors duration-fast group-hover:text-mint">
                            {r.label}
                          </span>
                          {r.role && <span className="ml-2 font-sans text-caption text-ink-3">{r.role}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </>
  )
}
