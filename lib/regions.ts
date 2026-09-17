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

/** Regions with real, built pages today. Grows as content ships (see the
 *  build plan — SEA/MENA land after India/USA prove the mechanism). Only
 *  LIVE_REGIONS are ever redirected into or offered in the switcher; a
 *  visitor whose country maps to a not-yet-live region is treated as Global. */
export const LIVE_REGIONS = ['in', 'us'] as const satisfies readonly Region[]
export type LiveRegion = (typeof LIVE_REGIONS)[number]

export const REGION_LABELS: Record<Region, string> = {
  in: 'India',
  us: 'United States',
  sea: 'Southeast Asia',
  mena: 'MENA',
}

/** The only paths with region variants, exactly as `req.nextUrl.pathname`
 *  reports them (the homepage is '/', not ''). Kept in sync with the
 *  app/[region]/ route tree — add a path here only once its
 *  app/[region]/<path>/page.tsx exists, or middleware will redirect into a 404. */
export const REGIONAL_PATHS: readonly string[] = ['/', '/lending', '/trust', '/loan-products']

export const REGION_COOKIE = 'krim_region'

const SEA_COUNTRIES = ['SG', 'MY', 'TH', 'ID', 'PH', 'VN', 'BN', 'KH', 'LA', 'MM']
const MENA_COUNTRIES = ['AE', 'SA', 'EG', 'QA', 'KW', 'BH', 'OM', 'JO', 'MA', 'DZ', 'TN', 'LB', 'IQ']

const COUNTRY_TO_REGION: Record<string, Region> = {
  IN: 'in',
  US: 'us',
  PR: 'us', // Puerto Rico
  ...Object.fromEntries(SEA_COUNTRIES.map((c) => [c, 'sea' as Region])),
  ...Object.fromEntries(MENA_COUNTRIES.map((c) => [c, 'mena' as Region])),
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
