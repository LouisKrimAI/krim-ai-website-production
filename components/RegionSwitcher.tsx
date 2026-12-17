'use client'

/**
 * RegionSwitcher — the visible, manual override for the geo-redirect
 * middleware sets up (lib/regions.ts). One option per LIVE_REGIONS entry,
 * then a divider and Global. On a regional page it swaps only the leading path
 * segment (structural — no per-page mapping to maintain); the equivalent
 * page in the new region doesn't exist yet, middleware/dynamicParams=false
 * will 404 it, same as any other bad link. On a non-regional page (e.g.
 * /krimos) it only remembers the choice via cookie — there's nothing to
 * navigate to. Picking Global sets the cookie to 'global', which the
 * middleware treats as an explicit suppression of geo-redirect, not "no
 * preference yet".
 */

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import {
  LIVE_REGIONS,
  REGIONAL_PATHS,
  REGION_COOKIE,
  REGION_LABELS,
  parseRegionalPath,
  type Region,
} from '@/lib/regions'

/** The list's width (w-44), used to decide whether it fits on its preferred side. */
const LIST_W = 176

export default function RegionSwitcher({
  className = '',
  placement = 'down',
  align = 'right',
}: {
  className?: string
  /** 'up' where the switcher sits at the bottom of the screen (footer, mobile menu). */
  placement?: 'down' | 'up'
  /** which edge of the trigger the list lines up with */
  align?: 'left' | 'right'
}) {
  const pathname = usePathname() ?? '/'
  const router = useRouter()
  const [open, setOpen] = useState(false)
  // The edge the list lines up with. Starts as `align` and is re-decided on
  // each open: where the trigger wraps to a screen edge (the footer at 320px)
  // the preferred side would push the list off-screen, so it flips. Only set
  // from a click, never during render, so SSR and hydration always agree.
  const [side, setSide] = useState(align)
  const { region: current, rest } = parseRegionalPath(pathname)

  // What the visitor last chose here, when the page itself cannot show it.
  // Without this, picking a region on a page that has no regional variant
  // (/krimos, /solutions) looked like a dead button: the cookie changed and
  // nothing on screen did.
  const [picked, setPicked] = useState<Region | 'global' | null>(null)

  function pick(region: Region | 'global') {
    document.cookie = `${REGION_COOKIE}=${region}; path=/; max-age=31536000; samesite=lax`
    setPicked(region)
    setOpen(false)

    // `rest` is the path with any region prefix stripped, so it is the Global
    // route this page corresponds to ('' at a region root, '/lending', ...).
    const globalPath = rest || '/'
    const hasVariant = REGIONAL_PATHS.includes(globalPath)

    if (region === 'global') {
      if (current) router.push(globalPath)
      return
    }
    // Navigate whenever the destination exists: either we are already on a
    // regional page, or this page has a regional variant to move to. The
    // homepage is '/' in REGIONAL_PATHS but '/in', never '/in/'.
    if (current || hasVariant) {
      router.push(`/${region}${globalPath === '/' ? '' : globalPath}`)
    }
    // Anywhere else the cookie alone steers the next region-eligible page.
  }

  const effective = current ?? (picked && picked !== 'global' ? picked : undefined)
  const label = effective ? REGION_LABELS[effective] : 'Global'

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setSide(
            align === 'right' && r.right < LIST_W + 16
              ? 'left'
              : align === 'left' && window.innerWidth - r.left < LIST_W + 16
                ? 'right'
                : align
          )
          setOpen((v) => !v)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
        }}
        className="flex min-h-[44px] items-center gap-1.5 font-mono text-label-micro uppercase tracking-[0.14em] text-ink-3 transition-colors hover:text-ink"
      >
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-mint/70" />
        {label}
        <span aria-hidden className={`transition-transform duration-fast ${open ? 'rotate-180' : ''}`}>
          ▾
        </span>
      </button>
      {open && (
        <>
          <button
            aria-hidden
            tabIndex={-1}
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setOpen(false)}
          />
          {/* Positioning lives on this wrapper, NOT on the list: `.glass` sets
              position:relative and is declared after Tailwind's utilities in
              globals.css, so `glass absolute` on one element silently becomes
              relative and the list drops into the parent's flex row (in the
              header it was vertically centred and spilled off the top). */}
          <div
            className={`absolute z-50 w-44 ${placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'} ${
              side === 'left' ? 'left-0' : 'right-0'
            }`}
          >
          <ul
            role="listbox"
            aria-label="Region"
            className="glass overflow-hidden rounded p-1.5"
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false)
            }}
          >
            {LIVE_REGIONS.map((r) => (
              <li key={r}>
                <button
                  type="button"
                  role="option"
                  aria-selected={effective === r}
                  onClick={() => pick(r)}
                  className={`flex min-h-[44px] w-full items-center rounded-sm px-3 text-left font-sans text-body-sm transition-colors hover:bg-ink/[0.05] ${
                    effective === r ? 'text-mint' : 'text-ink-2'
                  }`}
                >
                  {REGION_LABELS[r]}
                </button>
              </li>
            ))}
            <li role="presentation" aria-hidden className="mx-2 my-1 h-px bg-ink/10" />
            <li>
              <button
                type="button"
                role="option"
                aria-selected={!effective}
                onClick={() => pick('global')}
                className={`flex min-h-[44px] w-full items-center rounded-sm px-3 text-left font-sans text-body-sm transition-colors hover:bg-ink/[0.05] ${
                  !effective ? 'text-mint' : 'text-ink-2'
                }`}
              >
                Global
              </button>
            </li>
          </ul>
          </div>
        </>
      )}
    </div>
  )
}
