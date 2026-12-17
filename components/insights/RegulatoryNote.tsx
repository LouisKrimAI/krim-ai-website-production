/**
 * RegulatoryNote — the shared editorial furniture for the "Regulatory notes"
 * series (/insights/who-gave-the-ai-permission and
 * /insights/rbi-q-safe-model-risk-ai-agents-post-quantum).
 *
 * The series reads differently from the rest of /insights: it cites numbered
 * primary sources inline, it states its regulatory standing up front, and it
 * labels every diagram as illustrative rather than as a product screenshot.
 * Those three devices are the house pattern for this series, so they live here
 * instead of being rebuilt per article.
 *
 * Server components — no client JS.
 */

import * as React from 'react'
import Image from 'next/image'

/** Inline citation marker. Jumps to the numbered entry in <SourceList>.
 *
 *  TAP TARGET: this renders ~24x8px and that is deliberate, not an oversight. It
 *  is a <sup> inside running prose, which is WCAG 2.5.5's own "Inline" exception
 *  ("the target is in a sentence or block of text"). Padding it to the 44px floor
 *  would force the article's line-height open around every citation. An automated
 *  tap-target sweep WILL flag these on the two regulatory notes -- that is a false
 *  positive. The house 44px floor applies to standalone controls (see the footer
 *  social links and the /company LinkedIn buttons, both fixed 2026-12-15). */
export function Ref({ n }: { n: number }) {
  return (
    <sup className="ml-0.5">
      <a
        href={`#s${n}`}
        aria-label={`Source ${n}`}
        className="-mx-1 -my-1 inline-block px-1 py-1 font-mono text-[0.7em] text-cyan underline decoration-soft underline-offset-2 transition-colors hover:text-mint"
      >
        [{n}]
      </a>
    </sup>
  )
}

/**
 * The standing note: what the guidance legally is, or what a date actually
 * means. Deliberately not a glass accent card — it is a caveat, not a
 * highlight, and it must not compete with the article's signature block.
 */
export function NoteAside({ title, children }: { title: string; children: React.ReactNode }) {
  // py-8 and body-sm, not py-6/caption: these notes started as one-line caveats
  // and now run to several sentences, which at 13px was ~9 lines of unbroken
  // small grey type on mobile. body-sm carries no line-height of its own, so
  // leading-relaxed below still governs.
  return (
    <aside className="my-10 border-y border-soft py-8">
      <p className="font-mono text-label-micro uppercase text-gold">{title}</p>
      <p className="mt-3 font-sans text-body-sm leading-relaxed text-ink-2">{children}</p>
    </aside>
  )
}

export function NoteH2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-12 font-serif text-article leading-tight text-ink">
      {children}
    </h2>
  )
}

/**
 * A bordered diagram block with a mono label above and a caption below. Every
 * instance in this series carries a caption saying the content is illustrative;
 * that is a claim-floor requirement, not decoration, so `caption` is required.
 */
export function NotePanel({
  label,
  caption,
  children,
}: {
  /** Omit when the panel sits directly under a heading that already names it —
   *  an eyebrow repeating the h2 verbatim is noise, not structure. */
  label?: string
  caption: string
  children: React.ReactNode
}) {
  return (
    <figure className="my-10 rounded-sm border border-[color:var(--ctl-brd)] bg-[color:var(--fill-weak)] p-6 md:p-8">
      {label && <p className="font-mono text-label-micro uppercase text-ink-3">{label}</p>}
      <div className={label ? 'mt-5' : ''}>{children}</div>
      <figcaption className="mt-5 border-t border-soft pt-4 font-sans text-caption leading-relaxed text-ink-3">
        {caption}
      </figcaption>
    </figure>
  )
}

/** Numbered primary sources. Ids match the <Ref> anchors. */
export function SourceList({
  items,
  note,
}: {
  items: { label: string; href: string }[]
  note?: string
}) {
  return (
    <div id="sources" className="mt-12 border-t border-soft pt-8">
      {/* A heading, not a styled <p>: the citation list is a real section of
          the document, and both the source draft and assistive tech treat it
          as one. Sized to the label scale deliberately. */}
      <h2 className="font-mono text-label-micro uppercase text-ink-3">Sources</h2>
      {/* space-y-4, not -3: at eight entries most labels wrap on mobile, and a
          12px gap against ~8px intra-item leading fused the list into one block. */}
      <ol className="mt-4 space-y-4 font-mono text-caption leading-relaxed text-ink-3">
        {items.map((s, i) => (
          <li key={s.href} id={`s${i + 1}`} className="flex gap-3">
            <span aria-hidden className="shrink-0 text-cyan">
              [{i + 1}]
            </span>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-3 inline-block py-3 underline decoration-ink-3/50 underline-offset-4 transition-colors hover:text-mint"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ol>
      {note && <p className="mt-6 font-sans text-caption text-ink-3">{note}</p>}
    </div>
  )
}

/**
 * NoteFigure — an editorial photograph inside the prose column.
 *
 * The Regulatory-notes images are landscape (16:9) and carry the series'
 * material language: archival paper, a mint filament, a gold seal. They sit at
 * the full width of the prose column with a hairline frame and a brand wash, so
 * they read as part of the page rather than a pasted rectangle.
 *
 * `caption` is required. These are evocative images, not diagrams: the caption
 * is what ties the picture to the argument it illustrates, and without one the
 * reader is left to guess why a photograph interrupted the prose.
 */
export function NoteFigure({
  src,
  alt,
  caption,
  width,
  height,
  blur,
  priority = false,
}: {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  blur: string
  priority?: boolean
}) {
  return (
    <figure className="my-10">
      <div className="relative overflow-hidden rounded-lg border border-soft">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          placeholder="blur"
          blurDataURL={blur}
          priority={priority}
          sizes="(max-width: 768px) 100vw, 640px"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-4 max-w-[54ch] font-sans text-caption leading-relaxed text-ink-3">
        {caption}
      </figcaption>
    </figure>
  )
}
