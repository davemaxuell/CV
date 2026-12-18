export interface AboutDetail {
  term?: string;
  text: string;
  href?: string;
}

export interface AboutPoint {
  label: string;
  avatarContext: string;
  details: AboutDetail[];
}

export interface LanguageCredential {
  id: string;
  language: string;
  credential: string;
  issuer?: string;
  year?: string;
}

export interface Experience {
  id: string;
  company: string;
  location?: string;
  role: string;
  period: string;
  current?: boolean;
  department?: string;
  highlight?: string;
  highlightPoints: string[];
  points: string[];
  tools?: string[];
  iconBg?: string;
  iconType: 'university' | 'lab' | 'pharma' | 'bank' | 'global' | 'industry' | 'ta';
}

export interface Snapshot {
  src: string;
  label: string;
  alt: string;
  /** What the figure shows and what a reader should take from it. */
  caption: string;
  fit?: 'contain' | 'cover';
}

export interface ProjectDecision {
  choice: string;
  reason: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectEvidenceSheet {
  heading: string;
  items: ProjectMetric[];
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  affiliation?: string;
  period: string;
  result?: string;
  /** Short, plain-English bullet overview shown before expanding the case study. */
  overview: string[];
  summary: {
    problem: string;
    approach: string;
    outcome: string;
  };
  /** Why the problem is hard; follows summary.problem in the case study. */
  context: string;
  decisions: ProjectDecision[];
  evaluation?: string;
  results: ProjectMetric[];
  limitations?: string;
  role?: string;
  tags: string[];
  snapshots?: Snapshot[];
  evidenceSheet?: ProjectEvidenceSheet;
  liveUrl?: string;
  repositoryUrl?: string;
  modelUrl?: string;
  submissionUrl?: string;
  certificateUrl?: string;
  leaderboardUrl?: string;
}

export interface PublicationExplanation {
  problem: string;
  approach: string;
  evaluation: string;
  results: string;
  limitations?: string;
}

export interface Publication {
  id: string;
  title: string;
  conference: string;
  year: string;
  authorRole: 'First author' | 'Second author' | 'Co-author';
  status?: string;
  highlight?: string;
  highlightPoints: string[];
  award?: string;
  pages?: string;
  paperUrl?: string;
  paperSource?: string;
  abstract: string;
  summary: string;
  explanation: PublicationExplanation;
  metrics: { label: string; value: string }[];
  /** Figures taken from the paper itself, shown beside the abstract. */
  figures?: Snapshot[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  current?: boolean;
  gpa?: string;
  expectedGraduation?: string;
  highlightPoints: string[];
  details: string[];
  iconType: 'university' | 'language' | 'scholarship';
}

export interface RecognitionItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  badge?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  certificateUrl?: string;
  certificateLabel?: string;
}

export interface SkillCategory {
  id?: string;
  title: string;
  shortTitle?: string;
  iconName?: string;
  description?: string;
  items: string[];
}
