/**
 * Site navigation — the SINGLE source of truth for the banner mega-panel AND
 * the footer. Both import from here so the two can never drift apart again.
 *
 * One spine, four columns. Each column head links to that section's landing
 * page (its overview); the rows are its children. Descriptors (`role`) appear
 * only where a name needs translating — KrimOS layers and the Research work.
 * Column order (owner-set 2026-09-16): KrimOS, Research, Lending, Company —
 * the product, the science behind it, what it's for, then who we are. The
 * site is lending-only (Government and Enterprise domains retired 2026-09-16;
 * the old "Domains" column is now a single Lending pillar with depth: the
 * flagship page, then the three axes a buyer asks along — what is lent
 * (/loan-products), who operates it (/solutions, by role), and what kind of
 * institution is doing the lending (/lenders, added 2026-12-07)). The
 * KrimOS column's ROWS must match the order of the stack on /krimos —
 * components/krimos/layers.ts and components/home/PlatformLayers.tsx (deck
 * order, apps → foundation). A visitor who opens the banner and then looks at
 * the stack must read the same sequence. The banner lists the layers that have
 * their OWN PAGE; the /krimos stack additionally draws the parts that do not
 * (Karika and Kevat, which doorway to /architecture#intelligence-and-telecom).
 * Same order, different depth — never a different order. Kovida is the stack's foundation but
 * its page lives under Research, so it is listed there (once — never twice in
 * one panel). Lending first among Domains (the wedge); Architecture last in
 * Research (the substrate the science sits on); Trust first among the Company
 * rows (the proof, right behind identity).
 */

export type NavRow = { label: string; role?: string; href: string }
export type NavColumn = { title: string; href: string; rows: readonly NavRow[] }

export const NAV_COLUMNS: readonly NavColumn[] = [
  {
    title: 'KrimOS',
    href: '/krimos',
    rows: [
      { label: 'Kula', role: 'for your teams', href: '/krimos/kula' },
      { label: 'Kira', role: 'for your customers', href: '/kira' },
      { label: 'Karta', role: 'the AI co-workers', href: '/krimos/karta' },
      { label: 'Kendra', role: 'the engine & the gate', href: '/krimos/kendra' },
      { label: 'Kriya', role: 'the action library', href: '/krimos/kriya' },
    ],
  },
  {
    title: 'Research',
    href: '/research',
    rows: [
      { label: 'Epistemic AI', href: '/epistemic-ai' },
      { label: 'Kovida', role: 'the world lending model', href: '/research/world-lending-model' },
      { label: 'Safe Agent Harness', href: '/research/safe-agent-harness' },
      { label: 'Architecture', role: 'the substrate', href: '/architecture' },
    ],
  },
  {
    title: 'Lending',
    href: '/lending',
    rows: [
      { label: 'Loan Products', href: '/loan-products' },
      { label: 'Solutions', href: '/solutions' },
      { label: 'Lenders', href: '/lenders' },
    ],
  },
  {
    title: 'Company',
    href: '/company',
    rows: [
      { label: 'Trust', href: '/trust' },
      { label: 'Services', href: '/services' },
      { label: 'Insights', href: '/insights' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

// The top bar IS the four column heads — nothing else. Each opens the one
// shared sheet, with its own column highlighted. `match` drives the
// current-section mark.
export const NAV_TOP: readonly { label: string; href: string; match: string[] }[] = [
  { label: 'KrimOS', href: '/krimos', match: ['/krimos'] },
  { label: 'Research', href: '/research', match: ['/research', '/epistemic-ai', '/architecture'] },
  { label: 'Lending', href: '/lending', match: ['/lending', '/loan-products', '/solutions', '/lenders'] },
  { label: 'Company', href: '/company', match: ['/company', '/contact', '/trust', '/services', '/insights'] },
]
