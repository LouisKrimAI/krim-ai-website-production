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
