/**
 * Edge middleware — four responsibilities:
 *
 * 1. HTTP Basic auth on /admin and /api/admin (single-operator dashboard).
 *    If creds aren't configured the area returns 503 rather than open access.
 *
 * 2. Cache-Control: no-store on all HTML page routes.
 *    Vercel's Next.js framework layer sets `public, max-age=0, must-revalidate`
 *    by default, which Chrome stores in its memory cache and serves stale within
 *    a session even when ignoring must-revalidate. Middleware runs at the edge
 *    before framework headers and takes precedence. Static assets (_next/static)
 *    keep their own immutable headers — excluded from the matcher below. This
 *    also means a geo-redirect response (below) is never cached and served to
 *    the wrong visitor.
 *
 * 3. Apex → www redirect, with a carve-out for the service-worker kill switch.
 *    A pre-Next deployment of krim.ai registered a service worker in visitors'
 *    browsers that still serves the old site from Cache Storage on the apex
 *    origin. The worker is only evicted when its update check fetches a
 *    replacement script from the SAME path on the SAME origin — a redirect
 *    there counts as a failed check and keeps the zombie alive indefinitely.
 *    So /service-worker.js and /sw.js must return 200 on the apex (the
 *    self-destroying workers in public/), while every other apex request
 *    redirects to www. Requires the Vercel dashboard redirect for krim.ai to
 *    be DISABLED so these requests reach the app at all.
 *
 * 4. Region redirect — India/USA/SEA/MENA (lib/regions.ts). Resolution order:
 *    an explicit krim_region cookie wins over IP geolocation, which wins over
 *    no redirect at all (= the visitor sees the existing unprefixed "Global"
 *    site, unchanged — see lib/regions.ts's file header for why that isn't a
 *    fifth route tree). Only fires on REGIONAL_PATHS; every other route is
 *    untouched. Known crawlers are exempted entirely so every region stays
 *    independently indexable — this is a personalization redirect (307,
 *    never a permanent 301/308), since the same URL must resolve differently
 *    for the next visitor from a different country.
 */

import { NextResponse, type NextRequest } from 'next/server'
import { REGIONAL_PATHS, REGION_COOKIE, isLiveRegion, parseRegionalPath, regionForCountry } from './lib/regions'

// Crawlers must always get the exact URL they requested — never geo-redirected —
// so every region stays independently crawlable and indexable (this is also the
// reason this whole system uses distinct URLs per region rather than an
// invisible same-URL content swap).
//
// Social unfurlers belong here too, and were missing until 2026-12-12. They follow
// redirects, so a shared https://www.krim.ai/ link was resolving to /us (or /in) and
// the card rendered "Krim for United States" instead of the owner-set homepage title.
// Every LinkedIn, X, Slack and WhatsApp share of the homepage showed a region-stamped
// preview. These agents don't all self-identify as bots, so they need naming explicitly.
//
// The generic `bot|crawler|spider` tail catches the long tail that does self-identify;
// everything before it is an agent whose UA string contains none of those words.
const CRAWLER_UA =
  /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|PerplexityBot|Perplexity-User|Googlebot|Google-Extended|GoogleOther|Google-InspectionTool|Google-CloudVertexBot|Storebot-Google|Bingbot|bingbot|Applebot|meta-externalagent|Amazonbot|CCBot|facebookexternalhit|Twitterbot|LinkedInBot|Slackbot|Discordbot|TelegramBot|WhatsApp|Embedly|Iframely|SkypeUriPreview|redditbot|Bytespider|DuckDuckBot|YandexBot|bot|crawler|spider/i

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    // Excludes static assets (their Cache-Control comes from vercel.json) so
    // every image/logo request doesn't invoke the edge function. The SW
    // kill-switch files at the root (/service-worker.js, /sw.js) still match.
    '/((?!_next/static|_next/image|favicon\\.ico|api/|images/|brand/|videos/|decks/|resources/).*)',
  ],
}

// constant-time-ish string compare (avoids early-exit timing leaks)
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

const KILL_SWITCH_PATHS = ['/service-worker.js', '/sw.js']

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const host = req.headers.get('host') ?? ''

  // ── Apex domain: serve the SW kill switch, redirect everything else ────────
  if (host === 'krim.ai') {
    if (KILL_SWITCH_PATHS.includes(pathname)) {
      const res = NextResponse.next()
      // update checks must always see the current script, never a cached one
      res.headers.set('Cache-Control', 'no-store')
      return res
    }
    const url = req.nextUrl.clone()
    url.protocol = 'https'
    url.host = 'www.krim.ai'
    url.port = ''
    return NextResponse.redirect(url, 308)
  }

  // ── Region redirect ──────────────────────────────────────────────────────────
  if (!CRAWLER_UA.test(req.headers.get('user-agent') ?? '')) {
    const { region: currentRegion } = parseRegionalPath(pathname)

    if (isLiveRegion(currentRegion)) {
      // Already on a region-prefixed path (e.g. a shared /us/lending link) —
      // the URL wins, never bounce it. Just sync the cookie so a subsequent
      // visit to a bare path (e.g. /trust) lands back here.
      if (req.cookies.get(REGION_COOKIE)?.value !== currentRegion) {
        const res = NextResponse.next()
        res.cookies.set(REGION_COOKIE, currentRegion, { path: '/', maxAge: 31536000, sameSite: 'lax' })
        res.headers.set('Cache-Control', 'no-store')
        return res
      }
    } else if (REGIONAL_PATHS.includes(pathname)) {
      const cookieValue = req.cookies.get(REGION_COOKIE)?.value
      const cookieRegion = isLiveRegion(cookieValue) ? cookieValue : undefined
      // 'global' is a real cookie value (the visitor explicitly picked Global
      // in the switcher) — it must suppress geo resolution, not fall through it.
      const target =
        cookieValue === 'global' ? undefined : cookieRegion ?? regionForCountry(req.headers.get('x-vercel-ip-country'))

      if (target) {
        const suffix = pathname === '/' ? '' : pathname
        const url = req.nextUrl.clone()
        url.pathname = `/${target}${suffix}`
        const res = NextResponse.redirect(url, 307)
        res.cookies.set(REGION_COOKIE, target, { path: '/', maxAge: 31536000, sameSite: 'lax' })
        return res
      }
    }
  }

  // ── Admin auth ──────────────────────────────────────────────────────────────
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const user = process.env.ADMIN_USER
    const pass = process.env.ADMIN_PASSWORD
    if (!user || !pass) {
      return new NextResponse('Admin dashboard is not configured.', { status: 503 })
    }
    const header = req.headers.get('authorization') || ''
    const expected = `Basic ${btoa(`${user}:${pass}`)}`
    if (!header.startsWith('Basic ') || !safeEqual(header, expected)) {
      return new NextResponse('Authentication required.', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="Krim Admin", charset="UTF-8"' },
      })
    }
    return NextResponse.next()
  }

  // ── No-store for all HTML page routes ───────────────────────────────────────
  const res = NextResponse.next()
  res.headers.set('Cache-Control', 'no-store')
  return res
}
