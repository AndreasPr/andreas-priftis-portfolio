import type { AwardItem } from './types';

export const awardsData: AwardItem[] = [
  {
    id: 'best-graduate-2019',
    title: 'Best Graduate Student in 2019',
    issuer: 'State Scholarships Foundation - Greece (IKY) · Department of Digital Systems, University of Piraeus',
    yearOrPeriod: '2019',
    issuedOn: 'Jun 2021',
    context:
      'Best Graduate Student in the Department of Digital Systems at the University of Piraeus in 2019 with the highest Grade Point Average (GPA 8.52/10, Rank 1st). Formally issued in June 2021.',
    relatedEducationId: 'unipi-bs',
  },
  {
    id: 'igem-athens-gold',
    title: 'Gold Medal at the iGEM Competition',
    issuer: 'iGEM Foundation · iGEM Athens 2023 (Dry Lab)',
    yearOrPeriod: 'Nov 2023',
    issuedOn: 'Nov 2023',
    context:
      "Awarded at the International Genetically Engineered Machine (iGEM) Competition in Paris (Nov 2–5, 2023) among 400+ teams from 66 countries in the Diagnostics / Overgraduate category for developing an early Parkinson's disease diagnostic project alongside community outreach across schools, nursing homes, and refugee centers.",
    externalUrl: 'https://2023.igem.wiki/athens/',
    externalUrlLabel: 'Official iGEM Athens 2023 Wiki',
    relatedExperienceId: 'igem-dry-lab',
  },
];
