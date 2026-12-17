'use client'

/**
 * JurisdictionTabs — the regulation set per market, behind a tab.
 *
 * Two tones, decided by the data (the first item's `status`), never mixed in
 * one row:
 *  - 'encoded' (default): USA · UK · India · Nigeria · Brazil. Each tab reveals
 *    that jurisdiction's encoded frameworks as mint-dotted chips. Calm pill
 *    tabs (mint = active), one panel that cross-fades; the tab row wraps on
 *    narrow screens. This branch renders exactly as it always has.
 *  - 'designed': the /sea and /mena variants, whose countries are markets
 *    KrimOS is designed to fit, not markets it has encoded. Every mint cue
 *    (tabs, status line, chips, the .lume hover glow) is switched off
 *    together, and the frameworks use the same neutral marker as the Trust
 *    page's "designed around" standards list, so no buyer can read a
 *    designed-around country as encoded.
 * Reduced motion settles instantly.
 */

import { useRef, useState, type KeyboardEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export type Jurisdiction = {
  region: string
  short: string
  frameworks: string[]
  /** 'encoded' unless stated. A row is either all encoded or all designed. */
  status?: 'encoded' | 'designed'
  /** Designed tone only: the regulators, shown beside the status line. */
  regulator?: string
}

export default function JurisdictionTabs({
  items,
  designedLabel = 'Designed around',
}: {
  items: Jurisdiction[]
  /** Designed tone only: the status line above the chips. */
  designedLabel?: string
}) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const cur = items[active]
  const designed = items[0]?.status === 'designed'

  // Roving focus across the tab row (←/→/Home/End), per the WAI tabs pattern.
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const last = items.length - 1
    const next =
      e.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
      : e.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : -1
    if (next < 0) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  const tabId = (i: number) => `jur-tab-${items[i].short.replace(/\W+/g, '-').toLowerCase()}`
  const panelId = 'jur-panel'

  return (
    <div className="mx-auto mt-10 w-full max-w-[760px]">
      {/* pill tabs */}
      <div
        role="tablist"
        aria-label="Jurisdiction"
        onKeyDown={onKey}
        className={
          designed
            ? 'mx-auto grid w-full grid-cols-2 gap-1.5 rounded-lg border border-ink/10 bg-ink/[0.02] p-1.5 sm:flex sm:w-fit sm:max-w-full sm:flex-wrap sm:justify-center [&>*:last-child:nth-child(odd)]:col-span-2'
            : 'mx-auto flex w-fit max-w-full flex-wrap justify-center gap-1.5 rounded-lg border border-ink/10 bg-ink/[0.02] p-1.5'
        }
      >
        {items.map((j, i) => {
          const on = i === active
          const common = {
            ref: (el: HTMLButtonElement | null) => {
              tabs.current[i] = el
            },
            id: tabId(i),
            role: 'tab' as const,
            'aria-selected': on,
            'aria-controls': panelId,
            tabIndex: on ? 0 : -1,
            type: 'button' as const,
            onClick: () => setActive(i),
          }
          return designed ? (
            <button
              key={j.short}
              {...common}
              className="min-h-[44px] rounded-full border border-transparent px-3 font-mono text-label-micro uppercase tracking-[0.18em] text-ink-3 transition-colors duration-fast ease-standard hover:bg-ink/[0.03] hover:text-ink-2 focus-visible:!outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:bg-ink/[0.06] motion-reduce:transition-none aria-selected:border-ink/20 aria-selected:bg-ink/[0.06] aria-selected:text-ink sm:px-4"
            >
              {j.short}
            </button>
          ) : (
            <button
              key={j.short}
              {...common}
              className="inline-flex min-h-11 items-center rounded-full px-4 font-mono text-label-micro uppercase tracking-[0.18em] transition-all duration-300"
              style={{
                backgroundColor: on ? 'rgb(var(--c-mint) / 0.10)' : 'transparent',
                color: on ? 'var(--mint)' : 'var(--text-3)',
                boxShadow: on ? 'inset 0 0 0 1px rgb(var(--c-mint) / 0.30)' : 'none',
              }}
            >
              {j.short}
            </button>
          )
        })}
      </div>

      {/* panel — keyed by active so it always reflects the selected tab; a plain
          fade-in on each change (no exit/wait, which can stick) */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(active)}
        className={
          designed
            ? 'glass mt-7 min-h-[180px] rounded-lg p-6 sm:p-8 md:p-10'
            : 'lume glass mt-7 min-h-[180px] rounded-lg p-8 md:p-10'
        }
      >
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.28 }}
        >
          {designed ? (
            <>
              <div className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/[0.12] bg-ink/[0.03]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-ink-3" />
                </span>
                <div className="min-w-0">
                  <p className="font-serif text-display-4 leading-none text-ink">{cur.region}</p>
                  <p className="mt-2.5 font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">
                    {designedLabel}
                    {cur.regulator && (
                      <>
                        <span aria-hidden> · </span>
                        <span className="sr-only">, regulators: </span>
                        {cur.regulator}
                      </>
                    )}
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {cur.frameworks.map((f) => (
                  <span
                    key={f}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-ink/[0.03] px-4 py-2 font-mono text-[12px] tracking-[0.04em] text-ink-2"
                  >
                    <span aria-hidden className="h-1 w-1 rounded-full bg-ink-3" />
                    {f}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="font-serif text-display-4 leading-none text-ink">{cur.region}</p>
              <p className="mt-2.5 font-mono text-label-micro uppercase tracking-[0.2em] text-mint">
                Encoded &amp; enforced before any action
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {cur.frameworks.map((f) => (
                  <span
                    key={f}
                    className="inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[0.04] px-4 py-2 font-mono text-[12px] tracking-[0.04em] text-ink-2"
                  >
                    <span aria-hidden className="h-1 w-1 rounded-full bg-mint" />
                    {f}
                  </span>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  )
}
