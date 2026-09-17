'use client'

/**
 * RegionSwitcher — the visible, manual override for the geo-redirect
 * middleware sets up (lib/regions.ts). Five options: every LIVE_REGIONS
 * entry plus Global. On a regional page it swaps only the leading path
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
import { LIVE_REGIONS, REGION_COOKIE, REGION_LABELS, parseRegionalPath, type Region } from '@/lib/regions'

export default function RegionSwitcher({ className = '' }: { className?: string }) {
  const pathname = usePathname() ?? '/'
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const { region: current, rest } = parseRegionalPath(pathname)

  function pick(region: Region | 'global') {
    document.cookie = `${REGION_COOKIE}=${region}; path=/; max-age=31536000; samesite=lax`
    setOpen(false)
    if (region === 'global') {
      if (current) router.push(rest || '/')
      return
    }
    if (current) router.push(`/${region}${rest}`)
    // On a non-regional page there's nowhere to navigate — the cookie alone
    // is enough to steer the visitor's next region-eligible page view.
  }

  const label = current ? REGION_LABELS[current] : 'Global'

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3 transition-colors hover:text-ink"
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
          <ul
            role="listbox"
            aria-label="Region"
            className="glass absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-[10px] p-1.5"
          >
            {LIVE_REGIONS.map((r) => (
              <li key={r}>
                <button
                  type="button"
                  role="option"
                  aria-selected={current === r}
                  onClick={() => pick(r)}
                  className={`block w-full rounded-[6px] px-3 py-2 text-left font-sans text-[13.5px] transition-colors hover:bg-white/[0.05] ${
                    current === r ? 'text-mint' : 'text-ink-2'
                  }`}
                >
                  {REGION_LABELS[r]}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                role="option"
                aria-selected={!current}
                onClick={() => pick('global')}
                className={`block w-full rounded-[6px] px-3 py-2 text-left font-sans text-[13.5px] transition-colors hover:bg-white/[0.05] ${
                  !current ? 'text-mint' : 'text-ink-2'
                }`}
              >
                Global
              </button>
            </li>
          </ul>
        </>
      )}
    </div>
  )
}
