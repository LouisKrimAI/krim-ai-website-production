/**
 * IntegrationsMarquee — homepage integrations strip.
 *
 * CLAIM FLOOR (verified against the platform's origin/GTM, 2026-12-16): a logo here is a
 * CLAIM that an adapter exists. Only add a brand with a real server-side client. Removed on
 * 2026-12-16: the whole 'Core & lending' row (Temenos, Finastra, Oracle, FIS, Fiserv, Jack
 * Henry, nCino, Mambu, Thought Machine, Backbase, Finacle, Blend, Q2, ICE, MeridianLink,
 * BaNCS, Nucleus, Newgen) — there are ZERO core/LOS/LMS adapters; Equifax — no client exists;
 * Genesys/Five9/NICE — lender telephony is not connected; and the payments row — only
 * Razorpay is real. Also removed: Twilio and DocuSign — both are Krim's OWN single-instance
 * accounts, not something a lender brings; a logo here would repeat the Genesys defect.
 * Cloud and Models rows are where KrimOS RUNS, not lender systems.
 *
 * Integration logos
 * drifting horizontally across labelled rows (Linear/Vercel-grade partner strip).
 * Rows alternate direction, loop slowly and seamlessly (the logo set is duplicated
 * so the translate wraps with no jump), and pause on hover.
 *
 * Logos live as monochrome-friendly assets under /public/brand/integrations/
 * (svg or png, transparent). They are unified to white via a CSS filter and
 * normalised height so mismatched source art reads as one calm system.
 *
 * SELF-FILLING: each row declares the brands we intend to show; at render the
 * strip keeps only those whose asset is actually present on disk, and drops any
 * row left empty. So new categories (Credit & identity, Models & AI) appear the
 * moment their first logo is dropped in — no broken images, no code change. The
 * full target catalogue (the sourcing list) lives in CATALOGUE below.
 *
 * Server component (uses fs to resolve present assets). The @keyframes live in a
 * local <style> with uniquely named animations so globals.css is untouched.
 * GPU-only transforms; prefers-reduced-motion pins every row static. No props.
 */

import fs from 'node:fs'
import path from 'node:path'
import { imageSize } from 'image-size'

type Brand = { slug: string; alt: string }
type RowDef = {
  /** uppercase mono label shown beside the row */
  label: string
  /** 'connects' = a lender system KrimOS integrates with. 'runs' = where KrimOS itself
   *  runs (cloud, models). NEVER put a 'runs' vendor in 'connects': under the section's
   *  heading a visitor reads every logo as a system THEY run that Krim connects to. */
  group: 'connects' | 'runs'
  /** scroll direction — drives which keyframe + which fill order */
  dir: 'l' | 'r'
  /** loop duration in seconds (slow, premium drift) */
  duration: number
  brands: Brand[]
}

const BASE = '/brand/integrations'
const DIR = path.join(process.cwd(), 'public', 'brand', 'integrations')

// Target catalogue — lifecycle-ordered. Drop assets named <slug>.svg|png into
// /public/brand/integrations to light each one up. Brands without an asset are
// skipped; rows with no present assets are hidden entirely.
const CATALOGUE: RowDef[] = [
  {
    label: 'Credit & identity',
    group: 'connects',
    dir: 'r',
    duration: 60,
    brands: [
      { slug: 'transunion', alt: 'TransUnion' },
      { slug: 'experian', alt: 'Experian' },
      { slug: 'crif', alt: 'CRIF High Mark' },
      { slug: 'perfios', alt: 'Perfios' },
    ],
  },
  {
    label: 'Cloud & data',
    group: 'runs',
    dir: 'l',
    duration: 58,
    brands: [
      { slug: 'aws', alt: 'AWS' },
      { slug: 'azure', alt: 'Microsoft Azure' },
      { slug: 'googlecloud', alt: 'Google Cloud' },
      { slug: 'snowflake', alt: 'Snowflake' },
      { slug: 'databricks', alt: 'Databricks' },
      { slug: 'confluent', alt: 'Confluent' },
      { slug: 'postgresql', alt: 'PostgreSQL' },
      { slug: 'mongodb', alt: 'MongoDB' },
      { slug: 'elastic', alt: 'Elastic' },
    ],
  },
  {
    // Model-agnostic: KrimOS orchestrates and validates any model.
    label: 'Models & AI',
    group: 'runs',
    dir: 'r',
    duration: 54,
    brands: [
      { slug: 'openai', alt: 'OpenAI' },
      { slug: 'anthropic', alt: 'Anthropic' },
      { slug: 'gemini', alt: 'Google Gemini' },
      { slug: 'meta-llama', alt: 'Meta Llama' },
      { slug: 'mistral', alt: 'Mistral AI' },
      { slug: 'cohere', alt: 'Cohere' },
      { slug: 'nvidia', alt: 'NVIDIA' },
      { slug: 'huggingface', alt: 'Hugging Face' },
      { slug: 'langchain', alt: 'LangChain' },
      { slug: 'pinecone', alt: 'Pinecone' },
    ],
  },
  {
    label: 'CRM & payments',
    group: 'connects',
    dir: 'l',
    duration: 70,
    brands: [
      { slug: 'salesforce', alt: 'Salesforce' },
      { slug: 'hubspot', alt: 'HubSpot' },
      { slug: 'zendesk', alt: 'Zendesk' },
      { slug: 'razorpay', alt: 'Razorpay' },
    ],
  },
]

type Logo = { src: string; alt: string; w: number; h: number }
type Row = { label: string; group: 'connects' | 'runs'; dir: 'l' | 'r'; duration: number; logos: Logo[] }

/**
 * First existing asset for a slug (svg → png → webp) WITH its intrinsic
 * dimensions, or null if none present. Dimensions are read once at build time
 * so every <img> can carry width/height — the browser then knows each mark's
 * aspect ratio before a single byte loads, and the w-max track can never
 * resize mid-loop.
 */
function resolveLogo(slug: string, alt: string): Logo | null {
  for (const ext of ['svg', 'png', 'webp']) {
    const file = path.join(DIR, `${slug}.${ext}`)
    if (!fs.existsSync(file)) continue
    try {
      const { width, height } = imageSize(fs.readFileSync(file))
      if (width && height) return { src: `${BASE}/${slug}.${ext}`, alt, w: width, h: height }
    } catch {}
    // unreadable dimensions: fall back to a square hint rather than dropping the mark
    return { src: `${BASE}/${slug}.${ext}`, alt, w: 88, h: 88 }
  }
  return null
}

// Resolve the catalogue down to only what exists, dropping empty rows.
const ROWS: Row[] = CATALOGUE.map((row) => ({
  label: row.label,
  group: row.group,
  dir: row.dir,
  duration: row.duration,
  logos: row.brands
    .map((b) => resolveLogo(b.slug, b.alt))
    .filter((l): l is Logo => l !== null),
})).filter((row) => row.logos.length > 0)

/** Soft fade at both ends of every row so logos dissolve at the edges. */
const EDGE_MASK =
  'linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)'

function LogoItem({ logo }: { logo: Logo }) {
  return (
    <img
      src={logo.src}
      alt={logo.alt}
      // Intrinsic dimensions (read at build) give the browser each mark's aspect
      // ratio before load, so the w-max track holds its exact width from first
      // paint — the -50% seam can never jump, even before images arrive.
      width={logo.w}
      height={logo.h}
      loading="eager"
      decoding="async"
      draggable={false}
      // h-7 normalises every source asset to one height; the filter renders each
      // mark monochrome white so mismatched art reads as one system.
      data-logo-mark
      className="h-7 w-auto shrink-0 select-none transition-opacity duration-300 ease-out"
    />
  )
}

function MarqueeRow({ row }: { row: Row }) {
  const animationName = row.dir === 'l' ? 'krim-marquee-l' : 'krim-marquee-r'
  // Duplicate the set so the track is exactly 2× its content; translating
  // by -50% (or +/- equivalents) lands precisely on the seam → no jump.
  const track = [...row.logos, ...row.logos]

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
      {/* label + hairline rule */}
      <div className="flex shrink-0 items-center gap-3 md:w-44">
        <span className="font-mono text-label-micro uppercase tracking-[0.2em] text-ink-3">
          {row.label}
        </span>
        <span className="h-px flex-1 bg-ink/10 md:hidden" />
      </div>

      {/* drifting track — the group enables pause-on-hover */}
      <div
        className="krim-marquee group relative flex-1 overflow-hidden"
        style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
      >
        <div
          className="krim-marquee-track flex w-max items-center gap-14 pr-14 group-hover:[animation-play-state:paused] md:gap-20 md:pr-20"
          style={{
            animationName,
            animationDuration: `${row.duration}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            willChange: 'transform',
          }}
          aria-hidden={false}
        >
          {track.map((logo, i) => (
            <LogoItem key={`${logo.alt}-${i}`} logo={logo} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function IntegrationsMarquee() {
  return (
    <div className="mx-auto w-full max-w-site">
      {/* Self-contained keyframes — uniquely named so globals.css is untouched.
          translate3d keeps the animation on the GPU; -50% / from -50% lands on
          the duplicated seam. Reduced motion pins the track and restores opacity. */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
@keyframes krim-marquee-l {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }
}
@keyframes krim-marquee-r {
  from { transform: translate3d(-50%, 0, 0); }
  to   { transform: translate3d(0, 0, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .krim-marquee-track {
    animation: none !important;
    transform: none !important;
  }
}
`,
        }}
      />

      {/* the plate is light-mode only (see .krim-logo-plate in globals.css);
          in dark this wrapper carries no styles at all */}
      <div className="krim-logo-plate--band flex flex-col gap-9 md:gap-10">
        {([
          { key: 'connects', heading: 'Connects to' },
          { key: 'runs', heading: 'Runs on' },
        ] as const).map((g) => {
          const rows = ROWS.filter((r) => r.group === g.key)
          if (!rows.length) return null
          return (
            <div key={g.key} className="flex flex-col gap-7 md:gap-8">
              <h3 className="font-sans text-body-sm font-medium text-ink-2">{g.heading}</h3>
              {rows.map((row) => (
                <MarqueeRow key={row.label} row={row} />
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
