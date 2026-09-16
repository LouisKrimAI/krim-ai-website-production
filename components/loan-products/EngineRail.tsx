/**
 * EngineRail — the signature element on /loan-products. Five nodes, Perceive
 * through Act, the same sequence every product runs. Validate carries a
 * continuous cyan→mint pulse (app/globals.css · .engine-validate-node) — the
 * one visual argument of the page: the sequence never changes, only what
 * plugs into it does. Server component; the pulse is pure CSS.
 */

const STEPS = ['Perceive', 'Reason', 'Plan', 'Validate', 'Act']

export default function EngineRail({
  size = 'lg',
  orientation = 'vertical',
  animate = true,
  className = '',
}: {
  size?: 'lg' | 'sm'
  orientation?: 'vertical' | 'horizontal'
  /** the cyan→mint pulse is the page's one signature motion beat — keep it to a
   *  single instance and pass false for any repeated/secondary rail */
  animate?: boolean
  className?: string
}) {
  const node = size === 'lg' ? 'h-3 w-3' : 'h-2 w-2'
  const label = size === 'lg' ? 'text-[11px]' : 'text-[9.5px]'
  const gap = size === 'lg' ? 'gap-5' : 'gap-3'

  if (orientation === 'horizontal') {
    return (
      <div
        role="group"
        aria-label="The five-step validated sequence every product runs"
        className={`flex min-w-0 items-center ${gap} ${className}`}
      >
        {STEPS.map((step, i) => (
          <div key={step} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1.5">
              <span
                aria-hidden
                className={`block rounded-full ${node} ${
                  step === 'Validate' ? (animate ? 'engine-validate-node' : 'bg-mint/70') : 'bg-ink-3/50'
                }`}
              />
              <span className={`whitespace-nowrap font-mono ${label} uppercase tracking-[0.14em] text-ink-3`}>
                {step}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span aria-hidden className="h-px w-4 shrink-0 bg-white/[0.12] sm:w-8" />
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      role="group"
      aria-label="The five-step validated sequence every product runs"
      className={`flex min-w-0 flex-col items-center ${gap} ${className}`}
    >
      {STEPS.map((step, i) => (
        <div key={step} className="flex flex-col items-center">
          <span
            aria-hidden
            className={`block rounded-full ${node} ${
              step === 'Validate' ? (animate ? 'engine-validate-node' : 'bg-mint/70') : 'bg-ink-3/50'
            }`}
          />
          <span
            className={`mt-1.5 font-mono ${label} uppercase tracking-[0.14em] text-ink-3`}
            style={{ writingMode: 'horizontal-tb' }}
          >
            {step}
          </span>
          {i < STEPS.length - 1 && (
            <span aria-hidden className="my-2 h-6 w-px bg-white/[0.12]" />
          )}
        </div>
      ))}
    </div>
  )
}
