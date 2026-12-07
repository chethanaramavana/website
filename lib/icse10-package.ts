/** ICSE Grade 10 complete package: notes stay free; all papers, sample papers and chapter MCQs open. */
export const ICSE10_PACKAGE = {
  id: 'icse-grade10-complete-2026-27',
  title: 'ICSE Grade 10 Complete Practice Package',
  amount: 99900,
  previousAmount: 100000,
  path: '/icse/grade-10/complete-package',
  expiresAt: Date.parse('2027-04-01T00:00:00+05:30'),
  expiryLabel: '31 March 2027',
} as const;
export const icse10PackageOnSale = (now = Date.now()) => now < ICSE10_PACKAGE.expiresAt;
