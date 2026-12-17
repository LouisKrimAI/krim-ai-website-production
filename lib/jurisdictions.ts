/**
 * The five encoded-and-enforced markets — the single source of truth for both the
 * Trust page and the Lending compliance section, so the two never drift.
 * Order: USA · UK · India · Nigeria · Brazil. Surfaced through
 * components/trust/JurisdictionTabs.
 */

import type { Jurisdiction } from '@/components/trust/JurisdictionTabs'

export const JURISDICTIONS: Jurisdiction[] = [
  { region: 'United States', short: 'USA', frameworks: ['FDCPA', 'Reg F', 'TCPA', 'FCRA', 'ECOA / Reg B', 'TILA / Reg Z', 'SCRA', 'GLBA', 'UDAAP'] },
  { region: 'United Kingdom', short: 'UK', frameworks: ['FCA Consumer Duty', 'CONC sourcebook', 'Consumer Credit Act 1974', 'FCA Principles', 'DISP (complaints)', 'UK GDPR / DPA 2018', 'PECR', 'MLR 2017'] },
  { region: 'India', short: 'India', frameworks: ['RBI Digital Lending Guidelines', 'Fair Practices Code', 'KYC Master Direction', 'SARFAESI Act', 'DPDP Act 2023', 'TRAI TCCCPR', 'CIC reporting (CICRA)', 'PMLA / AML', 'RBI recovery-agent norms'] },
  { region: 'Nigeria', short: 'Nigeria', frameworks: ['CBN Prudential Guidelines', 'BOFIA 2020', 'FCCPC Digital Lending Regulations', 'NDPA 2023 (NDPC)', 'CBN Consumer Protection Framework', 'Credit Reporting Act 2017', 'CBN AML/CFT Regulations'] },
  { region: 'Brazil', short: 'Brazil', frameworks: ['LGPD (ANPD)', 'Código de Defesa do Consumidor (CDC)', 'Lei do Superendividamento', 'CMN / BCB resolutions', 'Cadastro Positivo', 'SCR credit reporting', 'COAF / Law 9.613'] },
]

/** Returns JURISDICTIONS reordered so the named market's entry (matched on
 *  `short`) is first — used by the regional /in and /us page variants so
 *  JurisdictionTabs' default-active tab (index 0) is the visitor's own
 *  market, without duplicating the data or the component. Unknown `short`
 *  or the global pages pass nothing and get the canonical order untouched. */
export function jurisdictionsLeadingWith(short?: string): Jurisdiction[] {
  if (!short) return JURISDICTIONS
  const idx = JURISDICTIONS.findIndex((j) => j.short === short)
  if (idx <= 0) return JURISDICTIONS
  return [JURISDICTIONS[idx], ...JURISDICTIONS.slice(0, idx), ...JURISDICTIONS.slice(idx + 1)]
}

/**
 * Markets KrimOS is DESIGNED AROUND, not encoded in: the /sea and /mena page
 * variants. Deliberately kept out of JURISDICTIONS (which renders as
 * "Encoded & enforced", mint) so a designed-around country can never be
 * shown as encoded. Rendered by JurisdictionTabs' neutral 'designed' tone.
 * Facts: docs/krim-content.md · "Southeast Asia — regulatory facts" and
 * "MENA — regulatory facts" (compiled 2026-09-17, updated 2026-09-22 with
 * sources). Chip labels are kept short so each fits on one line at 320px.
 */
export const DESIGNED_AROUND: Record<'sea' | 'mena', Jurisdiction[]> = {
  sea: [
    {
      region: 'Singapore', short: 'Singapore', status: 'designed', regulator: 'MAS',
      frameworks: ['Moneylenders Act 2008', 'PDPA 2012', 'Payment Services Act', 'MAS credit rules', 'BNPL Code of Conduct', 'Pawnbrokers Act 2015', 'MAS TRM Guidelines'],
    },
    {
      region: 'Indonesia', short: 'Indonesia', status: 'designed', regulator: 'OJK · BI',
      frameworks: ['P2SK Law 4/2023', 'POJK 40/2024 (P2P)', 'POJK 22/2023 (conduct)', 'POJK 32/2025 (BNPL)', 'UU PDP 27/2022', 'Fiduciary Security Law'],
    },
    {
      region: 'Thailand', short: 'Thailand', status: 'designed', regulator: 'BOT',
      frameworks: ['PDPA B.E. 2562', 'Debt Collection Act 2558', 'BOT responsible lending', 'Nano & Pico Finance', 'BOT hire-purchase rules', 'BOT AI risk guidelines'],
    },
    {
      region: 'Philippines', short: 'Philippines', status: 'designed', regulator: 'SEC · BSP',
      frameworks: ['FCPA (RA 11765)', 'Lending Company Act', 'Financing Company Act', 'Data Privacy Act 2012', 'SEC online lending rules', 'SEC collection guidance'],
    },
    {
      region: 'Vietnam', short: 'Vietnam', status: 'designed', regulator: 'SBV',
      frameworks: ['Law on Credit Institutions', 'PDP Law 91/2025', 'Cybersecurity Law 2025', 'AI Law 2025', 'Decree 94 sandbox'],
    },
    {
      region: 'Malaysia', short: 'Malaysia', status: 'designed', regulator: 'BNM · SC',
      frameworks: ['PDPA 2010 (amended 2024)', 'Consumer Credit Act 2025', 'Financial Services Act', 'BNM responsible financing', 'Hire-Purchase Act 1967', 'CMSA 2007 (P2P)', 'BNM RMiT'],
    },
  ],
  mena: [
    {
      region: 'United Arab Emirates', short: 'UAE', status: 'designed', regulator: 'CBUAE · DFSA · FSRA',
      frameworks: ['CBUAE Consumer Protection', 'Finance Companies Reg.', 'Bank Loans Reg. 29/2011', 'Credit Information Law', 'PDPL 45/2021', 'DIFC Data Protection Law', 'ADGM Data Protection'],
    },
    {
      region: 'Saudi Arabia', short: 'Saudi Arabia', status: 'designed', regulator: 'SAMA · SDAIA',
      frameworks: ['Finance Companies Law', 'SAMA Responsible Lending', 'SAMA BNPL Rules', 'Real Estate Finance Law', 'Finance Lease Law', 'PDPL (SDAIA)', 'SAMA Cyber Security'],
    },
    {
      region: 'Egypt', short: 'Egypt', status: 'designed', regulator: 'CBE · FRA',
      frameworks: ['Banking Law 194/2020', 'Consumer Finance Law 18/2020', 'Microfinance Law 141/2014', 'FinTech Law 5/2022', 'Leasing Law 176/2018', 'Data Protection Law 151/2020'],
    },
  ],
}
