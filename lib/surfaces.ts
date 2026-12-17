/**
 * The twelve surfaces and the workloads they run.
 *
 * Source: the Sep'26 enterprise sales deck, pages 9, 10 and 12, transcribed
 * into docs/krim-content.md §"Surfaces and workloads". This is the model the
 * product is actually sold with, and it is a better spine than the site's
 * architecture framing: a buyer asks "which of my costs does this touch, and
 * who owns that budget?" Surfaces and workloads answer that; Kendra and Kriya
 * do not.
 *
 * A SURFACE is where work happens — what customers, staff or field officers
 * touch. A WORKLOAD is the work itself: an economically distinct piece with a
 * volume driver, a unit and a budget owner. The twelve surfaces run the thirty
 * workloads between them.
 *
 * Single source for every page that shows them, so the set cannot drift.
 */

export type SurfaceFamily = 'borrower' | 'staff' | 'headless' | 'field'

export type Surface = {
  key: string
  family: SurfaceFamily
  name: string
  /** one sentence, from the deck */
  what: string
  /** whose budget it comes out of today — the buyer should feel their own P&L
   *  being mapped, not our vocabulary being taught */
  owner: string
}

/**
 * The group headings are deliberately NOT "borrower-facing / staff-facing /
 * headless / field". Breadth does not dilute the wedge; taxonomy does. A reader
 * alone with a page categorises in seconds, and a grid of twelve labelled with
 * our own vocabulary reads as an org chart of us. Named by who touches them, it
 * reads as a map of their operation — which is the point.
 */
export const FAMILIES: Record<SurfaceFamily, { label: string; note: string; rgb: string }> = {
  borrower: { label: 'Where borrowers meet you', note: 'App, phone, video.', rgb: 'var(--cyan-rgb)' },
  staff: { label: 'Where your teams work', note: 'Queues, approvals, the record.', rgb: 'var(--mint-rgb)' },
  headless: { label: 'No screen at all', note: 'Nobody opens these. They just run.', rgb: 'var(--azure-rgb)' },
  field: { label: 'Out on the road', note: 'One app, three missions, a different authority on each.', rgb: 'var(--gold-rgb)' },
}

export const SURFACES: Surface[] = [
  {
    key: 'contact-centre',
    family: 'borrower',
    name: 'Contact centre',
    owner: 'Customer ops · Collections',
    what: 'Voice, WhatsApp, SMS and email. Every call leaves a decision trace: the policy in force, what the agent was permitted to offer, and what it refused.',
  },
  {
    key: 'consumer-app',
    family: 'borrower',
    name: 'Consumer app',
    owner: 'Digital · Onboarding ops',
    what: 'Self-serve origination, servicing and payments on mobile and web, with an assisted journey for borrowers who need one.',
  },
  {
    key: 'video-kyc',
    family: 'borrower',
    name: 'Video KYC',
    owner: 'Onboarding ops',
    what: 'Guided and multilingual, with the evidence pack assembled as it runs. The verification decision stays with your team.',
  },
  {
    key: 'copilot',
    family: 'staff',
    name: 'Underwriter & officer copilot',
    owner: 'Credit',
    what: 'Assembles the file, surfaces the policy exceptions and drafts the recommendation. The officer decides.',
  },
  {
    key: 'agent-desktop',
    family: 'staff',
    name: 'Live agent desktop',
    owner: 'Customer ops',
    what: 'Case queues, escalations and approvals. Where your operators pick up whatever the agent escalates.',
  },
  {
    key: 'compliance',
    family: 'staff',
    name: 'Compliance & audit',
    owner: 'Compliance',
    what: 'Continuous control testing, evidence assembly and reporting against your own control set.',
  },
  {
    key: 'settlement',
    family: 'headless',
    name: 'Settlement & reconciliation',
    owner: 'Finance ops',
    what: 'Payment posting, matching and exception resolution, closed daily rather than chased.',
  },
  {
    key: 'collections-strategy',
    family: 'headless',
    name: 'Collections strategy',
    owner: 'Collections',
    what: 'Sets the treatment ladder, the channel and the timing per borrower segment. Execution passes to the contact centre.',
  },
  {
    key: 'campaign',
    family: 'headless',
    name: 'Campaign & creative',
    owner: 'Marketing',
    what: 'Personalised flyers, banners and short-form video by segment and language, cleared for suitability and disclosure before anything renders.',
  },
  {
    key: 'recovery-visits',
    family: 'field',
    name: 'Collections & recovery visits',
    owner: 'Recovery',
    what: 'Settlement authority capped per officer, contact-hour and conduct rules enforced on the device, every visit geo-stamped.',
  },
  {
    key: 'verification',
    family: 'field',
    name: 'Verification & document collection',
    owner: 'Credit ops',
    what: 'Address and business verification, with document quality checked at the door rather than rejected a week later.',
  },
  {
    key: 'collateral',
    family: 'field',
    name: 'Asset & collateral evaluation',
    owner: 'Credit ops',
    what: 'Property, vehicle and gold assessment: structured capture, photographs and the valuation inputs behind the LTV decision.',
  },
]

export type LifecycleStage =
  | 'sourcing'
  | 'underwriting'
  | 'disbursal'
  | 'servicing'
  | 'collections'
  | 'closure'

export type Workload = {
  name: string
  /** the desk whose budget carries it today — the deck's most persuasive detail,
   *  and the only axis on the site that names a cost centre */
  owner: string
  /** in the cluster a first deployment covers */
  first: boolean
  /** keyed to the SIX stages /lending already walks, so the site carries one
   *  lifecycle list rather than two at different grains */
  stage: LifecycleStage
}

/**
 * The workloads the deck names, placed on the lifecycle /lending already uses.
 * The deck counts thirty in total; these are the ones it names, so the copy
 * must never imply the list is exhaustive.
 */
export const WORKLOADS: Workload[] = [
  { name: 'Lead & prospect engagement', owner: 'Sales / telesales', first: true, stage: 'sourcing' },
  { name: 'Application intake', owner: 'Onboarding ops', first: true, stage: 'sourcing' },
  { name: 'KYC verification', owner: 'Onboarding ops', first: true, stage: 'sourcing' },
  { name: 'Income & employment verification', owner: 'Credit ops', first: true, stage: 'underwriting' },
  { name: 'Credit assessment support', owner: 'Credit', first: true, stage: 'underwriting' },
  { name: 'Disbursement & release', owner: 'Disbursal ops', first: false, stage: 'disbursal' },
  { name: 'Servicing & payment posting', owner: 'Customer ops', first: false, stage: 'servicing' },
  { name: 'Statements & notices', owner: 'Customer ops', first: false, stage: 'servicing' },
  { name: 'Complaints & grievance', owner: 'Grievance', first: false, stage: 'servicing' },
  { name: 'Delinquency treatment', owner: 'Collections', first: true, stage: 'collections' },
  { name: 'Promise-to-pay management', owner: 'Collections', first: true, stage: 'collections' },
  { name: 'Agency & field allocation', owner: 'Recovery', first: true, stage: 'collections' },
  { name: 'Reconciliation', owner: 'Finance ops', first: false, stage: 'closure' },
  { name: 'Regulatory reporting', owner: 'Compliance', first: false, stage: 'closure' },
  { name: 'Exception management', owner: 'Operations risk', first: false, stage: 'closure' },
]

/** Disbursement is deliberately outside the first cluster — see docs/krim-content.md. */
export const DISBURSEMENT_NOTE =
  'The first cluster stops short of disbursement on purpose: it is the one action that cannot be undone, and so the clearest case for proving eligibility before anything moves.'
