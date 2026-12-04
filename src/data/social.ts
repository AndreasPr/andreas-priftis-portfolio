import type { ContentConflictFlag, SocialLinkItem } from './types';
import { profileData } from './profile';

export const socialLinksData: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/AndreasPr',
    href: 'https://github.com/AndreasPr',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/andreas-priftis',
    href: 'https://www.linkedin.com/in/andreas-priftis/',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: profileData.email,
    href: `mailto:${profileData.email}`,
    external: true,
  },
];

/**
 * Authoritative source conflicts flagged for manual review rather than guessing.
 */
export const contentConflictFlags: ContentConflictFlag[] = [
  {
    field: 'Name spelling',
    authoritativeValue: 'Andreas Priftis',
    conflictingCvValue: 'ANDREAS PRIFTI (CV header)',
    resolution:
      'Using "Andreas Priftis" as specified in the authoritative profile brief; CV header omits the trailing "s".',
  },
  {
    field: 'LinkedIn profile URL',
    authoritativeValue: 'https://www.linkedin.com/in/andreas-priftis/',
    conflictingCvValue: 'https://www.linkedin.com/in/andreas-priftis-650779139/ (embedded PDF link)',
    resolution:
      'Using the clean custom slug from the authoritative profile brief; flagged for confirmation if a redirect or old slug is preferred.',
  },
  {
    field: 'Uploaded CV PDF privacy boundary',
    authoritativeValue: 'Do not publish phone number or immigration details publicly',
    conflictingCvValue: 'Uploaded PDF includes telephone number and residency text',
    resolution:
      'Public routes use the privacy-redacted interactive resume and print-to-PDF workflow instead of exposing the unredacted CV file.',
  },
  {
    field: 'University of Chicago degree & major nomenclature',
    authoritativeValue: 'Master of Science in Computer Science (approved CV / brief)',
    conflictingCvValue: 'Education.csv: degreeName "Master\'s degree", Major: Software Engineering',
    resolution:
      'Retained approved M.S. in Computer Science title alongside the Software Engineering focus and 9-course list from Education.csv; flagged for transcript reconciliation.',
  },
  {
    field: 'University of Piraeus degree & department nomenclature',
    authoritativeValue: 'Bachelor of Science in Computer Science (approved CV / brief)',
    conflictingCvValue:
      'Education.csv / Honors.csv: degreeName "Bachelor\'s degree", Department of Digital Systems, Major: Software & Data Systems',
    resolution:
      'Retained approved B.S. in Computer Science title while surfacing Department of Digital Systems, Software & Data Systems focus, Rank 1st, and GPA 8.52/10 from the LinkedIn export.',
  },
  {
    field: 'AWS credential end dates & license identifiers',
    authoritativeValue: 'Only AWS Certified CloudOps Engineer - Associate supplies an end date (Feb 2029)',
    conflictingCvValue:
      'Solutions Architect - Associate (Jun 2021), Developer - Associate (Dec 2022), and SA Professional (Feb 2023) export finishedOn: null and licenseNumber: null',
    resolution:
      'Displayed exact exported dates cleanly, omitted null end dates and license numbers, and avoided inferring active/current validity where unverified.',
  },
  {
    field: 'Anthropic Academy & Terraform credential scope vs LinkedIn CSV export',
    authoritativeValue: 'Retained separately approved Anthropic Academy & HashiCorp Terraform records',
    conflictingCvValue: 'Certifications 2.csv (33 records) does not include Anthropic Academy or Terraform rows',
    resolution:
      'Kept separately approved Anthropic Academy and in-progress Terraform tracks clearly labeled as external to the LinkedIn CSV export without reintroducing any unapproved records.',
  },
];
