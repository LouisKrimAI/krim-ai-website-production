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
    // Homepage tab title is owner-set (2026-12-17, superseding "Krim -
    // Regulated Autonomy"): "Krim - Sovereign Superintelligence for Lending".
    // It matches the locked hero line and now carries the lending category in
    // the one place every tab, bookmark and search result shows.
    //
    // The per-page suffix is deliberately just "— Krim". The old "— Krim ·
    // Safe Superintelligence" cost 31 characters before a page name started,
    // which pushed a dozen article titles past the ~60 chars Google renders
    // and truncated the words doing the SEO work. The brand line lives in the
    // homepage title, the descriptions and the OG titles.
    default: 'Krim - Sovereign Superintelligence for Lending',
    template: '%s — Krim',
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
  // ONE value, deliberately not media-gated. The site opens dark for everyone
  // (owner, 2026-12-17), so gating the browser chrome on prefers-color-scheme
  // would hand a light-OS visitor light chrome above a dark page. ThemeToggle
  // patches this tag imperatively when the visitor chooses light.
  themeColor: '#09090C',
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

            DARK IS THE DEFAULT, and it does NOT follow the OS (owner,
            2026-12-17). Only an explicit stored 'light' produces the light
            site; everything else resolves to dark, including a first visit on
            a light-mode machine. Dark is the brand's primary canvas and the
            ground the orb, the glass and the whole colour system were designed
            on, so a first impression must not be left to the visitor's laptop.
            The server ships NO theme attribute, so the authored CSS defaults
            are dark and the common path sees zero change; a storage-blocked
            browser falls back to that same default, which is self-consistent.

            React never renders anything theme-dependent — the attribute lives
            outside React entirely. That is what keeps this clear of the
            hydration-mismatch class of bug (see the reduced-motion rule). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var e=document.documentElement;try{var s=localStorage.getItem('krim-theme');var t=s==='light'?'light':'dark';e.setAttribute('data-theme',t);e.setAttribute('data-theme-pref',t);e.style.colorScheme=t}catch(_){e.setAttribute('data-theme','dark');e.setAttribute('data-theme-pref','dark');e.style.colorScheme='dark'}})()",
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
