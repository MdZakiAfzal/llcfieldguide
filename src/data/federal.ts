/**
 * Federal (IRS / FinCEN) facts reused across state pages. Same rule as state data:
 * every claim points at an official source with the date someone last checked it.
 */
import type { Source } from '../content.config';

export const FEDERAL_SOURCES = {
  irsEin: {
    id: 'irs-ein',
    title: 'Get an employer identification number',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number',
    accessed: '2026-12-03',
    kind: 'agency-page',
  },
  irsSs4: {
    id: 'irs-ss4',
    title: 'Instructions for Form SS-4 (Rev. December 2025)',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/instructions/iss4',
    accessed: '2026-12-03',
    kind: 'instructions',
  },
  irsIrmEin: {
    id: 'irs-irm-ein',
    title: 'Internal Revenue Manual 21.7.13, Assigning Employer Identification Numbers (EINs)',
    publisher: 'Internal Revenue Service',
    url: 'https://www.irs.gov/irm/part21/irm_21-007-013r',
    accessed: '2026-12-03',
    kind: 'instructions',
  },
} satisfies Record<string, Source>;

export const EIN = {
  /** IRS: "You never have to pay a fee for an EIN." */
  free: true,
  /** Online application needs a US principal place of business and the responsible party's SSN or ITIN. */
  onlineRequires: 'a principal place of business in the US and an SSN or ITIN for the responsible party',
  /** SS-4 instructions, applicants with no US residence / principal place of business. */
  international: {
    faxFromUS: '855-215-1627',
    faxFromAbroad: '304-707-9471',
    phone: '267-941-1099',
    phoneHours: '6:00 a.m. to 11:00 p.m. Eastern time, Monday through Friday',
    faxTurnaround: 'generally within 4 business days',
  },
  src: ['irs-ein', 'irs-ss4'],
} as const;
