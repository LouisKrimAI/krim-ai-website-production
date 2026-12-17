/**
 * Region variants — India / USA / Southeast Asia / MENA, chosen by visitor IP
 * (middleware.ts) with a manual override (components/RegionSwitcher.tsx).
 * Edge-safe: no Node APIs, importable from middleware, client components and
 * generateStaticParams alike.
 *
 * Everyone else (UK, EU, Australia, Nigeria, Brazil, unmatched IPs) sees the
 * existing unprefixed site unchanged — that IS the "Global" bucket, not a
 * fifth route tree. Only REGIONAL_PATHS carry variants; every other route
 * (/krimos, /architecture, /company, /contact, ...) is untouched by this
 * system entirely.
 */

export const REGIONS = ['in', 'us', 'sea', 'mena'] as const
export type Region = (typeof REGIONS)[number]

/** Regions with real, built pages. Only LIVE_REGIONS are ever redirected
 *  into or offered in the switcher; a visitor whose country maps to a
 *  not-yet-live region is treated as Global. India and the US are encoded
 *  markets; Southeast Asia and MENA are markets KrimOS is
 *  designed to fit (docs/krim-content.md claim-floor notes), and their pages
 *  say so. */
export const LIVE_REGIONS = ['in', 'us', 'sea', 'mena'] as const satisfies readonly Region[]
export type LiveRegion = (typeof LIVE_REGIONS)[number]

export const REGION_LABELS: Record<Region, string> = {
  in: 'India',
  us: 'United States',
  sea: 'Southeast Asia',
  // Owner-set (2026-10-01): MENA, not a narrower label. Page coverage is the
  // Gulf and Egypt, which body copy says where it matters.
  mena: 'MENA',
}

/** The region as it reads mid-sentence ("Loan products in the US"). */
export const REGION_IN_PROSE: Record<Region, string> = {
  in: 'India',
  us: 'the US',
  sea: 'Southeast Asia',
  mena: 'MENA',
}

/** The only paths with region variants, exactly as `req.nextUrl.pathname`
 *  reports them (the homepage is '/', not ''). Kept in sync with the
 *  app/[region]/ route tree — add a path here only once its
 *  app/[region]/<path>/page.tsx exists, or middleware will redirect into a 404. */
export const REGIONAL_PATHS: readonly string[] = ['/', '/lending', '/trust', '/loan-products']

export const REGION_COOKIE = 'krim_region'

/** ISO 3166 country codes each region serves. The single source for both
 *  the geo-redirect (COUNTRY_TO_REGION) and hreflang (regionAlternates), so
 *  the two can never disagree about who a variant is for. */
export const REGION_COUNTRIES: Record<Region, readonly string[]> = {
  in: ['IN'],
  us: ['US', 'PR'], // PR = Puerto Rico
  // ASEAN's eleven, Timor-Leste included (admitted 26 Oct 2025).
  sea: ['SG', 'MY', 'TH', 'ID', 'PH', 'VN', 'BN', 'KH', 'LA', 'MM', 'TL'],
  // The GCC plus Egypt and Jordan, which share the salary-transfer and
  // debt-burden mechanics the page describes. The French-first Maghreb and the
  // markets whose regulators the page doesn't cover stay on Global.
  mena: ['AE', 'SA', 'EG', 'QA', 'KW', 'BH', 'OM', 'JO'],
}

const COUNTRY_TO_REGION: Record<string, Region> = Object.fromEntries(
  REGIONS.flatMap((r) => REGION_COUNTRIES[r].map((c) => [c, r] as const))
)

const SITE = 'https://www.krim.ai'

/** hreflang map for one REGIONAL_PATHS page, shared by the Global page and
 *  every regional variant (hreflang must be reciprocal: each URL in the set
 *  lists all the others, itself included). A multi-country region has no
 *  hreflang code of its own, so each of its countries is annotated
 *  separately, all pointing at the one regional URL, which is valid. The
 *  pages are English throughout, hence en-XX. `globalPath` is the Global
 *  route: '' for the homepage, '/lending' and so on. */
export function regionAlternates(globalPath: string): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const r of LIVE_REGIONS) {
    for (const c of REGION_COUNTRIES[r]) languages[`en-${c}`] = `${SITE}/${r}${globalPath}`
  }
  languages['x-default'] = `${SITE}${globalPath}`
  return languages
}

export function isRegion(value: string | undefined | null): value is Region {
  return !!value && (REGIONS as readonly string[]).includes(value)
}

export function isLiveRegion(value: string | undefined | null): value is LiveRegion {
  return !!value && (LIVE_REGIONS as readonly string[]).includes(value)
}

/** Resolves a 2-letter ISO country code to a LIVE region, or undefined
 *  (meaning: Global — no redirect). Unknown/unmatched codes, and codes that
 *  map to a region that isn't live yet, both resolve to undefined on purpose. */
export function regionForCountry(code?: string | null): LiveRegion | undefined {
  if (!code) return undefined
  const region = COUNTRY_TO_REGION[code.toUpperCase()]
  return isLiveRegion(region) ? region : undefined
}

/** Strips a leading /in, /us, /sea or /mena segment from a pathname, if
 *  present, returning { region, rest } — rest always starts with "/" (or is
 *  "" for the bare region root, matched against REGIONAL_PATHS as ''). */
export function parseRegionalPath(pathname: string): { region?: Region; rest: string } {
  const match = pathname.match(/^\/(in|us|sea|mena)(\/.*)?$/)
  if (!match) return { rest: pathname }
  const region = match[1] as Region
  const rest = match[2] ?? ''
  return { region, rest }
}
