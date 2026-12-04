import type { AttributionEntry, LinkDirectoryItem } from './types';
import { profileData } from './profile';
import { socialLinksData } from './social';

export interface NavItem {
  label: string;
  to: string;
}

export const topNavLinks: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/projects' },
  { label: 'Blog', to: '/blog' },
  { label: 'Resume', to: '/resume' },
];

export const moreNavLinks: NavItem[] = [
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/experience#education' },
  { label: 'Certifications', to: '/certifications' },
  { label: 'Honors', to: '/about#honors' },
  { label: 'Volunteering', to: '/experience?category=leadership' },
  { label: 'Links', to: '/links' },
];

export const footerNavigation = {
  general: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Experience', to: '/experience' },
    { label: 'Education & Honors', to: '/experience#education' },
    { label: 'Certifications', to: '/certifications' },
    { label: 'Resume', to: '/resume' },
  ],
  workAndWriting: [
    { label: 'All Projects', to: '/projects' },
    { label: 'Relaymark', to: '/projects/relaymark' },
    { label: 'AI Travel Agent', to: '/projects/ai-travel-agent' },
    { label: 'Volunteering', to: '/experience?category=leadership' },
    { label: 'Engineering Blog', to: '/blog' },
  ],
  connect: [
    { label: 'Contact', to: '/contact' },
    { label: 'Links Directory', to: '/links' },
    { label: 'Attribution', to: '/attribution' },
  ],
};

const githubLink = socialLinksData.find((s) => s.id === 'github')?.href ?? 'https://github.com/AndreasPr';
const linkedinLink =
  socialLinksData.find((s) => s.id === 'linkedin')?.href ??
  'https://www.linkedin.com/in/andreas-priftis/';

export const linksDirectoryData: LinkDirectoryItem[] = [
  {
    label: 'GitHub — AndreasPr',
    description: 'Source repositories including Relaymark and AI Travel Agent.',
    href: githubLink,
    external: true,
    category: 'Engineering',
  },
  {
    label: 'LinkedIn — Andreas Priftis',
    description: 'Professional background, education, and engineering timeline.',
    href: linkedinLink,
    external: true,
    category: 'Primary',
  },
  {
    label: `Email — ${profileData.email}`,
    description: 'Direct email for full-time software engineering opportunities and technical discussions.',
    href: `mailto:${profileData.email}`,
    external: true,
    category: 'Primary',
  },
  {
    label: 'Interactive Resume',
    description: 'Privacy-redacted structured resume with print-to-PDF support.',
    href: '/resume',
    external: false,
    category: 'Documents',
  },
  {
    label: 'Relaymark Case Study',
    description: 'Multi-tenant link management platform with MCP interface and Kafka pipeline.',
    href: '/projects/relaymark',
    external: false,
    category: 'Engineering',
  },
  {
    label: 'AI Travel Agent Case Study',
    description: 'Budget-aware conversational planner benchmarked at 84% Recall@5.',
    href: '/projects/ai-travel-agent',
    external: false,
    category: 'Engineering',
  },
  {
    label: 'iGEM Athens 2023 Wiki',
    description: 'Official 2023 iGEM Gold Medal team website built with the Dry Lab team.',
    href: 'https://2023.igem.wiki/athens/',
    external: true,
    category: 'Engineering',
  },
];

export const attributionData: AttributionEntry[] = [
  {
    category: 'Design Reference',
    name: 'Aayush Bharti Portfolio Aesthetic Study',
    purpose:
      'Visual atmosphere, dark editorial typography hierarchy, bento spacing, and glassmorphic navigation inspiration.',
    licenseOrSource: 'Original AP implementation & custom components',
  },
  {
    category: 'Typography',
    name: 'Plus Jakarta Sans, Cormorant Garamond & JetBrains Mono',
    purpose:
      'Display/body sans-serif, italic editorial serif accents, and tabular monospace labels.',
    licenseOrSource: 'Google Fonts (SIL Open Font License)',
  },
  {
    category: 'UI & Animation',
    name: 'React, Tailwind CSS, Motion, Lucide React & Recharts',
    purpose:
      'Component primitives, scroll reveals, neutral interface iconography, and verified metric visualizations.',
    licenseOrSource: 'MIT Open Source Licenses',
  },
  {
    category: 'Technology Icons',
    name: 'Devicon & Simple Icons',
    purpose:
      'Official programming language, framework, database, DevOps, and cloud tooling brand marks preserved in original brand colors.',
    licenseOrSource: 'MIT / CC0 1.0 Open Source Trademarks of Respective Owners',
  },
  {
    category: 'Brand Marks',
    name: 'SVGL Open Brand Directory',
    purpose:
      'Dark-mode compatible vector marks for GitHub, Anthropic, Vercel, Render, Next.js, OpenAI, Ollama, MCP, HashiCorp, and AWS.',
    licenseOrSource: 'SVGL Directory · Trademarks belong to respective owners',
  },
  {
    category: 'Credentials',
    name: 'AWS Training & Certification Badges (Credly)',
    purpose:
      'Official proctored AWS Certification, AWS Knowledge Badge, and AWS Cloud Quest emblems representing earned credentials.',
    licenseOrSource: 'Amazon Web Services (non-commercial portfolio display)',
  },
  {
    category: 'Institutions & Orgs',
    name: 'University & Community Emblems',
    purpose:
      'Official marks representing the University of Chicago, Chicago Booth, University of Piraeus, University of Michigan, IEEE EMBS, iGEM Foundation, AIESEC, and KodeKloud.',
    licenseOrSource: 'Respective institutional brand identities',
  },
  {
    category: 'Brand Identity',
    name: 'AP Geometric Monogram',
    purpose: 'Personal architectural SVG brand mark designed specifically for Andreas Priftis.',
    licenseOrSource: 'Original vector artwork',
  },
];
