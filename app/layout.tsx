import type { Metadata, Viewport } from 'next'
import { Newsreader, Inter, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import Analytics from '@/components/Analytics'
import UpdateBanner from '@/components/UpdateBanner'
import ArrivalBoot from '@/components/ArrivalBoot'
import BackdropGate from '@/components/BackdropGate'
import BackgroundPrefetch from '@/components/BackgroundPrefetch'
import ResearchBackdrop from '@/components/ResearchBackdrop'
import WovenRingBackdrop from '@/components/WovenRingBackdrop'

// `latin-ext` is REQUIRED on all three families and must not be dropped to save bytes.
// Verified 2026-12-12 by walking every rendered text node on 20 routes: the Sanskrit
// diacritics in the brand vocabulary — ā ś ṇ ṣ (Krim-Nyāya, Navya-Nyāya, Pramāṇa, Doṣa,
// Yogyatā) — render in Inter (17 text nodes), Newsreader (11, including <h3> headings)
// and IBM Plex Mono (3). Dropping the subset does not degrade gracefully: it swaps a
// single glyph mid-word to a fallback face, inside the product's own name. The macrons
// are a locked naming rule, so "write Nyaya instead" is not an escape either.
//
// `fallback` is explicit because next/font cannot compute metric overrides for Newsreader
// (`next build` warns: "Failed to find font override values for font 'Newsreader'"), and
// Newsreader is the display face on every h1/h2 on the site. Without a declared fallback
// the headings swap from the generic serif with zero metric compensation; measured CLS is
// ~0 today only because all ten faces are preloaded and land inside the swap block.
const display = Newsreader({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  weight: ['300', '400', '500'],
  variable: '--font-display',
  fallback: ['Iowan Old Style', 'Palatino', 'Georgia', 'Times New Roman', 'serif'],
})
const body = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  fallback: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
})
const mono = IBM_Plex_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
  variable: '--font-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
})
// NOTE: the wordmark is an SVG (KrimLogoAnimated) — no logo webfont is loaded.

export const metadata: Metadata = {
  metadataBase: new URL('https://www.krim.ai'),
  title: {
    // Homepage tab title is owner-set (2026-08-22): "Krim - Regulated
    // Autonomy". Every other page reads "{Page} — Krim · Safe
    // Superintelligence". The keyword-rich lending positioning lives in the
    // description / OG titles, where it does the SEO work.
    default: 'Krim - Regulated Autonomy',
    template: '%s — Krim · Safe Superintelligence',
  },
  description:
    'KrimOS is the operating system for lending: AI co-workers that run the whole lifecycle, every action validated before it executes, inside your own walls.',
  icons: {
    // dark-tiled mark so it stays visible on a white browser tab (the bare mint
    // mark washed out); SVG for crisp tabs, .ico as the universal fallback.
    icon: [
      { url: '/brand/logo/KRIM-favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/brand/logo/KRIM-favicon-512.png',
  },
  openGraph: {
    siteName: 'Krim',
    type: 'website',
    url: 'https://www.krim.ai',
    images: ['/opengraph-image'],
  },
  twitter: { card: 'summary_large_image', site: '@TheKrimAI' },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
}

/**
 * Browser chrome follows the theme. The `media` keys read the SYSTEM setting,
 * so a visitor who FORCES the opposite theme gets the wrong chrome until the
 * toggle patches this meta tag imperatively — which ThemeToggle does on mount
 * and on every change.
 */
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09090C' },
    { media: '(prefers-color-scheme: light)', color: '#F2F5F9' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {/* Pre-paint: resolve the colour theme BEFORE the first pixel.

            Synchronous and un-deferred on purpose — a classic inline script
            blocks the parser here, so <html data-theme> is set before any paint.
            Never next/script (afterInteractive = deferred = a guaranteed flash)
            and never type="module" (implicitly deferred).

            The server ships NO theme attribute, so the authored CSS defaults
            are dark and a dark-preferring visitor sees zero change. A
            light-preferring one has the attribute set before first style
            resolution. Both flash directions are covered, and a storage-blocked
            browser falls back to the CSS default, which is self-consistent.

            React never renders anything theme-dependent — the attribute lives
            outside React entirely. That is what keeps this clear of the
            hydration-mismatch class of bug (see the reduced-motion rule). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var e=document.documentElement;try{var s=localStorage.getItem('krim-theme');var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');e.setAttribute('data-theme',t);e.setAttribute('data-theme-pref',s||'system');e.style.colorScheme=t}catch(_){e.setAttribute('data-theme','dark');e.setAttribute('data-theme-pref','system');e.style.colorScheme='dark'}})()",
          }}
        />

        {/* Pre-paint: tag the cluster so its page <main> starts hidden (globals.css)
            until the backdrop has rendered — no flash. Hard fallback reveals the
            text even if the gate script never runs. JS-off skips this entirely, so
            content stays visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var p=location.pathname,e=document.documentElement,c=p.indexOf('/krimos')===0?'platform':(p==='/research'||p.indexOf('/research/')===0||p==='/epistemic-ai')?'research':'';if(c){e.setAttribute('data-cluster',c);setTimeout(function(){e.setAttribute('data-bg-ready','')},600);}}catch(_){}})()",
          }}
        />

        {/* Evict any service worker left behind by earlier deployments — a
            leftover worker serves visitors a stale copy of the whole site from
            Cache Storage, ignoring every HTTP header. Runs after load, silent
            on the 99% of browsers that have none. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator){addEventListener('load',function(){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})}).catch(function(){})})}",
          }}
        />

        {/* shared, persistent backdrops, each gated by route (see components):
            the research cluster keeps the lab render; everything except /krimos*
            and the research routes gets the woven ring */}
        <ResearchBackdrop />
        <WovenRingBackdrop />
        {children}
        <Analytics />
        <UpdateBanner />
        <ArrivalBoot />
        <BackdropGate />
        <BackgroundPrefetch />
      </body>
    </html>
  )
}
