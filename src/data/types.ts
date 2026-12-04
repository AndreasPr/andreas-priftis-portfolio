export type AssetStatus = 'ready' | 'dev-placeholder';

export interface ManagedAsset {
  id: string;
  label: string;
  src: string | null;
  alt: string;
  status: AssetStatus;
  aspectRatio: '1:1' | '4:3' | '16:9';
  width?: number;
  height?: number;
  devNote?: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface ContentConflictFlag {
  field: string;
  authoritativeValue: string;
  conflictingCvValue: string;
  resolution: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  title: string;
  headline: string;
  subheadline: string;
  location: string;
  availability: string;
  email: string;
  specializations: string[];
  introParagraphs: string[];
  professionalInterests: string[];
  personalInterests: string[];
  engineeringPrinciples: {
    index: string;
    title: string;
    description: string;
  }[];
  assets: {
    portrait: ManagedAsset;
    relaymarkScreenshot: ManagedAsset;
    travelAgentScreenshot: ManagedAsset;
  };
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export type ExperienceCategory =
  | 'engineering'
  | 'leadership'
  | 'enterprise'
  | 'finance';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  category: ExperienceCategory;
  isVolunteer?: boolean;
  isPrototype?: boolean;
  isSoftwareEngineeringEmployment: boolean;
  timelineNote?: string;
  bullets: string[];
  stack?: string[];
  quantifiedHighlights?: {
    metric: string;
    label: string;
  }[];
  relatedProjectIds?: string[];
  relatedAwardId?: string;
}

export interface EducationItem {
  id: string;
  entryType: 'degree' | 'coursework';
  degree: string;
  programFocus?: string;
  department?: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  rank?: string;
  completedCoursesCount?: number;
  thesisTitle?: string;
  thesisProjectId?: string;
  coursework?: string[];
  achievement?: string;
  notes?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  yearOrPeriod: string;
  issuedOn?: string;
  context: string;
  externalUrl?: string;
  externalUrlLabel?: string;
  relatedExperienceId?: string;
  relatedEducationId?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  level: string;
  domain: 'Cloud Architecture' | 'Infrastructure as Code' | 'Applied AI';
  focusAreas: string[];
}

export type ImportedCredentialCategory =
  | 'Proctored AWS Certification'
  | 'Technical Courses & Exam Prep'
  | 'AWS Knowledge Badges'
  | 'Workshops, Business & Digital Marketing'
  | 'Language Qualifications';

export interface ImportedCredentialRecord {
  id: string;
  name: string;
  issuer: string | null;
  startedOn: string;
  finishedOn: string | null;
  licenseNumber: string | null;
  category: ImportedCredentialCategory;
  isProctoredVendorCertification: boolean;
  linkedShowcaseId?: string;
}

export interface AdditionalProjectItem {
  id:
    | 'ziphost-web-hosting'
    | 'heart-disease-prediction-system'
    | 'salesforce-marine-bunkers'
    | 'salesforce-national-insurance';
  editorialNumber: string;
  title: string;
  categoryLabel: string;
  provenanceLabel: string;
  period: string;
  startedOn: string;
  finishedOn: string;
  summary: string;
  description: string;
  technologies: string[];
  url: string | null;
  clientConfidentialityNote?: string;
  relatedEducationId?: string;
  relatedExperienceId?: string;
}

export interface ProjectArchitectureNode {
  id: string;
  label: string;
  layer: 'client' | 'api' | 'ai' | 'data' | 'infra';
  detail: string;
}

export interface ProjectArchitectureEdge {
  from: string;
  to: string;
  label: string;
}

export interface ProjectVerifiedMetric {
  label: string;
  value: string;
  numericValue?: number;
  unit?: string;
  context: string;
}

export interface ProjectCaseStudy {
  slug: 'relaymark' | 'ai-travel-agent';
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  timeframe: string;
  repoUrl: string;
  demoUrl?: string;
  route: string;
  stack: string[];
  summary: string;
  highlights: string[];
  architectureSummary: string;
  architectureNodes: ProjectArchitectureNode[];
  architectureEdges: ProjectArchitectureEdge[];
  verifiedMetrics: ProjectVerifiedMetric[];
  engineeringDecisions: {
    title: string;
    rationale: string;
  }[];
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  topic: string;
  status: 'published' | 'draft';
  relatedProjectSlug?: 'relaymark' | 'ai-travel-agent';
}

export interface BlogPost extends BlogPostMeta {
  rawContent: string;
}

export interface LinkDirectoryItem {
  label: string;
  description: string;
  href: string;
  external: boolean;
  category: 'Primary' | 'Engineering' | 'Documents';
}

export interface AttributionEntry {
  category: string;
  name: string;
  purpose: string;
  licenseOrSource: string;
}
