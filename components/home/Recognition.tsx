/**
 * Recognition — official programme marks: a NVIDIA Inception membership, a
 * nasscom Gen AI Foundry Program place, a DPIIT (Startup India) recognition,
 * and STPI incubation. NOT customers, investors or endorsements — the precise
 * relationship lives in each mark's alt text.
 *
 * Design: a quiet credential strip on the site's dark glass. Each mark is
 * monochrome white at reduced opacity (a CSS filter inverts the source PNG to a
 * single tone), so the row reads as recognition, not advertising. Presence over
 * colour fidelity — the standard pattern for "recognized by" strips on dark sites.
 * Assets: /public/images/badges/<slug>.png (transparent, normalised height).
 */
/* eslint-disable @next/next/no-img-element */

const MARKS = [
  { src: '/images/badges/dpiit-startup-india.png', alt: 'Recognised by DPIIT — Startup India' },
  { src: '/images/badges/nvidia-inception.png', alt: 'Member of NVIDIA Inception' },
  // Traced from the owner's supplied artwork (2026-12-17), not an official
  // download: the mark is a white silhouette with the card knocked out, which
  // is all the brightness(0) invert(1) filter above needs. Native content was
  // ~52px tall, so replace this with the official asset if nasscom supply one.
  { src: '/images/badges/nasscom-genai-foundry.png', alt: 'Member of the nasscom Gen AI Foundry Program' },
  { src: '/images/badges/stpi.png', alt: 'Incubated at STPI' },
]

/** Dark glass card; each official mark on its own soft-white chip. */
export default function Recognition({ className = '' }: { className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-site ${className}`}>
      <p className="text-center font-mono text-label-micro uppercase tracking-[0.22em] text-ink-3">
        Recognition &amp; programmes
      </p>
      <div
        className="krim-plate-glass relative mt-6 overflow-hidden rounded-xl border border-soft px-7 py-8 md:px-12 md:py-9"
      >
        {/* the family's luminous top thread — dark only; on paper the band has
            no sheen to catch (see .krim-logo-plate in globals.css) */}
        <span
          aria-hidden
          className="krim-plate-thread pointer-events-none absolute inset-x-0 top-0 h-px"
        />
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-12 md:gap-14">
          {MARKS.map((m) => (
            <img
              key={m.src}
              src={m.src}
              alt={m.alt}
              decoding="async"
              data-logo-mark={m.src.includes('stpi') ? 'opaque' : ''}
              className="h-7 w-auto select-none object-contain transition-opacity duration-300 md:h-8"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
