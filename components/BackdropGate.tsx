'use client'

/**
 * BackdropGate — holds a cluster's page text until its fixed backdrop has
 * rendered, then reveals it (KrimOS: background → text; Research: background →
 * orb → text).
 *
 * It marks <html data-cluster="…"> for the active route and adds data-bg-ready
 * once the backdrop signals (or a safety timeout fires). globals.css fades the
 * page <main> in off those attributes. The pre-paint inline script in the layout
 * sets the initial data-cluster so there is no flash on first load; this runs the
 * client-side updates (navigation + the ready flag) in a layout effect so an
 * in-site navigation doesn't flash either. Renders nothing.
 */

import { useEffect, useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import { isBackdropReady, subscribeBackdropReady, type Cluster } from '@/lib/backdropReady'

const useIso = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function clusterFor(p: string): '' | Cluster {
  if (p.startsWith('/krimos')) return 'platform'
  if (p === '/research' || p.startsWith('/research/') || p === '/epistemic-ai') return 'research'
  return ''
}

export default function BackdropGate() {
  const pathname = usePathname()

  useIso(() => {
    const el = document.documentElement
    const cluster = clusterFor(pathname || '')
    // If this same cluster was already revealed (the pre-paint script's 4.5s
    // fallback fires before hydration on slow devices), never re-hide content —
    // stripping data-bg-ready here made visible text vanish for exactly the
    // users the fallback exists to protect.
    const alreadyRevealed =
      !!cluster && el.getAttribute('data-cluster') === cluster && el.hasAttribute('data-bg-ready')
    if (cluster) el.setAttribute('data-cluster', cluster)
    else el.removeAttribute('data-cluster')
    if (!alreadyRevealed) el.removeAttribute('data-bg-ready')
    if (!cluster) return

    let done = false
    const reveal = () => { if (!done) { done = true; el.setAttribute('data-bg-ready', '') } }
    if (alreadyRevealed || isBackdropReady(cluster)) { reveal(); return }
    const unsub = subscribeBackdropReady(cluster, reveal)
    // Cap the wait at 300ms rather than 4s. The gate waits on a backdrop image
    // (PlatformBackdrop probes a ~205KB WebP), so on any slow connection the
    // timeout — not the image — was what revealed the text: measured LCP 5,240ms
    // on /krimos, 5,076ms on /research/safe-agent-harness, and on /krimos/karta
    // the LCP element was the decorative backdrop itself rather than the headline.
    // A cached or fast backdrop still signals first and still leads the text, so
    // the intended order survives in the common case; this only bounds the bad one.
    const t = window.setTimeout(reveal, 300)
    return () => { unsub(); window.clearTimeout(t) }
  }, [pathname])

  return null
}
