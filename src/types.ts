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

export interface ProjectSnapshot {
  src: string;
  label: string;
  alt: string;
  fit?: 'contain' | 'cover';
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  affiliation?: string;
  period: string;
  description: string;
  summaryPoints: string[];
  highlights: string[];
  tags: string[];
  image?: string;
  snapshots?: ProjectSnapshot[];
  linkText?: string;
  liveUrl?: string;
  repositoryUrl?: string;
  modelUrl?: string;
  submissionUrl?: string;
  certificateUrl?: string;
  result?: string;
  leaderboardUrl?: string;
  award?: string;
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
