import type { Config } from 'tailwindcss'

/**
 * Krim — Tailwind theme, generated from docs/design-tokens.md.
 * One dark canvas (#09090C / #04060C) · mint = validated/learned ·
 * cyan (orb) = proposed/thinking · gold sparingly for amber/exception.
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      /**
       * Every colour reads a channel token from app/globals.css, so the whole
       * palette flips with [data-theme]. The `<alpha-value>` placeholder is
       * load-bearing: Tailwind injects opacity by PARSING the configured
       * colour, and a bare var() is unparseable — `bg-mint/70` would then emit
       * fully-opaque mint with no build error and no warning. There are 119
       * slash-opacity uses on these tokens, so this form is mandatory, and it
       * is why the --c-* channels are space-separated.
       */
      colors: {
        bg: { DEFAULT: 'rgb(var(--c-bg) / <alpha-value>)', deep: 'rgb(var(--c-bg-deep) / <alpha-value>)' },
        surface: {
          DEFAULT: 'rgb(var(--c-surface) / <alpha-value>)',
          raised: 'rgb(var(--c-surface-raised) / <alpha-value>)',
        },
        mint: {
          DEFAULT: 'rgb(var(--c-mint) / <alpha-value>)',
          bright: 'rgb(var(--c-mint-bright) / <alpha-value>)',
          dim: 'rgb(var(--c-mint-dim) / <alpha-value>)',
          deep: 'rgb(var(--c-mint-deep) / <alpha-value>)',
        },
        'on-mint': 'rgb(var(--c-on-mint) / <alpha-value>)',
        // the primary action keeps the brand fill in both themes; only its
        // boundary against the canvas changes (see --cta-ring)
        cta: {
          DEFAULT: 'rgb(var(--c-cta) / <alpha-value>)',
          hover: 'rgb(var(--c-cta-hover) / <alpha-value>)',
          active: 'rgb(var(--c-cta-active) / <alpha-value>)',
        },
        'on-cta': 'rgb(var(--c-on-cta) / <alpha-value>)',
        gold: {
          DEFAULT: 'rgb(var(--c-gold) / <alpha-value>)',
          dim: 'rgb(var(--c-gold-dim) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--c-text) / <alpha-value>)',
          2: 'rgb(var(--c-text-2) / <alpha-value>)',
          3: 'rgb(var(--c-text-3) / <alpha-value>)',
        },
        orb: { stroke: 'rgb(var(--c-orb-stroke) / <alpha-value>)', glow: 'rgb(var(--c-orb-glow) / <alpha-value>)' },
        cyan: 'rgb(var(--c-cyan) / <alpha-value>)', // grammar alias: proposed / thinking
        azure: 'rgb(var(--c-azure) / <alpha-value>)', // peer-set identity hue only (TrustPillars, family panels)
        pass: 'rgb(var(--c-mint) / <alpha-value>)',
        amber: 'rgb(var(--c-gold) / <alpha-value>)',
        fail: 'rgb(var(--c-fail) / <alpha-value>)',
      },
      // These two carry their own alpha, so they stay complete colours: a
      // `<alpha-value>` form would make the un-modified `border-soft` opaque.
      borderColor: {
        soft: 'var(--border)',
        strong: 'var(--border-strong)',
      },
      // decoration-soft was used in 4 files with no key here, so every one of them
      // rendered a full-strength underline instead of the soft rule intended.
      textDecorationColor: {
        soft: 'var(--border)',
        strong: 'var(--border-strong)',
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['var(--font-body)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'Consolas', 'monospace'],
      },
      // 14px uppercase mono needs more than mono-data's native 0.02em and less
      // than eyebrow's 0.2em, which overflows a narrow label track. Introduced
      // for the /lenders constraint ledger; documented in docs/design-tokens.md.
      letterSpacing: {
        label: '0.08em',
      },
      fontSize: {
        // type scale — docs/design-tokens.md §2, scaled up for presence
        'display-hero': ['clamp(3rem, 6.6vw, 5.75rem)', { lineHeight: '1.04', letterSpacing: '-0.02em', fontWeight: '400' }],
        'display-1': ['clamp(2.3rem, 4.6vw, 3.9rem)', { lineHeight: '1.08', letterSpacing: '-0.015em', fontWeight: '400' }],
        'display-2': ['clamp(1.6rem, 2.4vw, 2.05rem)', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '500' }],
        'display-3': ['clamp(1.7rem, 3.2vw, 2.5rem)', { lineHeight: '1.14', letterSpacing: '-0.012em', fontWeight: '400' }],
        // in-card title: the size the homepage kept improvising as 1.2/1.3/1.35/1.4rem
        'display-4': ['clamp(1.25rem, 1.6vw, 1.45rem)', { lineHeight: '1.3', letterSpacing: '-0.005em', fontWeight: '500' }],
        // impact figures: outranks display-1 slightly so a numeral never reads as
        // a second headline voice; tabular so a grid of figures lines up
        'display-figure': ['clamp(3rem, 5vw, 4.75rem)', { lineHeight: '1', letterSpacing: '-0.022em', fontWeight: '400' }],
        // the smallest label allowed on the homepage. 10px was unreadable: a
        // billboard has no business setting type below 11px.
        // Weight 600, not 500. At 11-13px with 0.18-0.2em tracking the strokes
        // are so thin that antialiasing costs ~1.6x of the contrast the colour
        // implies — these labels measured 3.5-4.4:1 on paper at AA-passing
        // colours. Weight buys the ink back without darkening the palette
        // further, and the tier stays distinct from --text-2.
        'label-micro': ['0.6875rem', { lineHeight: '1', letterSpacing: '0.18em', fontWeight: '600' }],
        eyebrow: ['0.8125rem', { lineHeight: '1', letterSpacing: '0.2em', fontWeight: '600' }],
        // editorial: the fixed size the 21 insight articles kept improvising as
        // text-[1.5rem] -- 105 call sites, in exactly two class strings (article
        // h2 with leading-tight, pull-quote with leading-snug). Fixed, NOT a
        // clamp: the prose column is a fixed 640px, so a fluid heading would
        // only drift against a measure that never moves. Declared WITHOUT a
        // line-height so it sets font-size alone, exactly as the arbitrary did,
        // and the call sites keep their own leading.
        article: '1.5rem',
        'body-lg': ['1.25rem', { lineHeight: '1.62' }],
        body: ['1.0625rem', { lineHeight: '1.62' }],
        // ui/secondary sans: the gap between caption (13px) and body (17px) had
        // no token, which is why page chrome improvised 13.5 / 14 / 14.5 / 16.5px
        // -- four sizes, three of them half-pixel, on nav, footer, cards and the
        // region switcher. Same bug the `cta` token above was created to fix.
        // No line-height, so it sets font-size alone and call sites keep their
        // own leading.
        'body-sm': '0.875rem',
        caption: ['0.8125rem', { lineHeight: '1.55' }],
        'mono-data': ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.02em', fontWeight: '500' }],
        // The two CTAs sit side by side in every hero and every closing block.
        // They were 15px and 14.5px — a half-pixel apart, neither on the scale.
        cta: ['0.9375rem', { lineHeight: '1', fontWeight: '500' }],
      },
      borderRadius: {
        sm: 'var(--r-sm)',
        DEFAULT: 'var(--r)',
        lg: 'var(--r-lg)',
        xl: 'var(--r-xl)',
      },
      maxWidth: {
        measure: 'var(--measure)',
        site: '1200px',
      },
      padding: {
        'section-y': 'var(--section-y)',
      },
      transitionTimingFunction: {
        'out-soft': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-soft': 'cubic-bezier(0.65, 0, 0.35, 1)',
        standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        fast: '150ms',
        DEFAULT: '240ms',
        slow: '420ms',
      },
    },
  },
  plugins: [],
}

export default config
