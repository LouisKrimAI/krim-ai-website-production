/**
 * ProofOfValue — the 30-day offer, as its own beat near the end of the page.
 *
 * It used to sit immediately under the impact figures, where it competed with
 * them: the figures are the argument, this is the ask. Separated, each gets a
 * clean read, and the offer lands in the conversion run beside "how you start".
 *
 * Server component — no hooks.
 */

import Reveal from '@/components/Reveal'
import { Eyebrow, CTA } from '@/components/ui'

const MEASURES = ['Straight-through rate, on your files', 'Work cleared per person', 'Contact coverage on late accounts']

export default function ProofOfValue() {
  return (
    <Reveal>
      <div className="glass glass-peak glass-peak-static grid items-center gap-8 rounded-lg p-8 md:grid-cols-[1fr_auto] md:p-12">
        <div>
          <Eyebrow tone="mint">30-day proof of value</Eyebrow>
          <p className="mt-4 font-serif text-display-2 text-ink">
            Thirty days, one workflow, your numbers.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {MEASURES.map((m) => (
              <li key={m} className="flex items-center gap-2.5">
                <span aria-hidden className="h-px w-3 shrink-0 bg-ink/20" />
                <span className="font-sans text-body text-ink-2">{m}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:justify-self-end">
          <CTA href="/contact">Book a demo</CTA>
        </div>
      </div>
    </Reveal>
  )
}
