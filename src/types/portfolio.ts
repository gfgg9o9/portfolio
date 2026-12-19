export interface ProjectDiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  layer: 'source' | 'transport' | 'core' | 'store' | 'external' | 'boundary';
  details: string;
  protocols?: string[];
}

export interface ProjectDiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface ArchitectureDiagramData {
  id: string;
  title: string;
  caption: string;
  viewBox: string;
  nodes: ProjectDiagramNode[];
  edges: ProjectDiagramEdge[];
  zoneLabels?: { text: string; x: number; y: number; width: number; height: number }[];
}

export interface EvidenceItem {
  id: string;
  title: string;
  kind: 'architecture' | 'schema' | 'config' | 'workflow' | 'table' | 'checklist';
  status: 'Verified Schematic' | 'Structure Reference' | 'Masked Excerpt' | 'Pending Report Import';
  summary: string;
  code?: string;
  columns?: string[];
  rows?: string[][];
}

export interface FullStackProjectEntry {
  id: string;
  title: string;
  domain: string;
  problem: string;
  role: string;
  architecture: string;
  stack: string[];
  database: string;
  securityNotes: string;
  challenges: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  domainTags: string[];
  featured: boolean;
  emphasis?: 'primary' | 'standard';
  shortDescription: string;
  technologies: string[];
  evidenceLabel: string;
  role: string;
  timeframe: string;
  repoUrl?: string;
  docsNote: string;
  overview: string;
  problem: string;
  objectives: string[];
  implementation: { title: string; description: string; points?: string[] }[];
  architecture: ArchitectureDiagramData;
  evidence: EvidenceItem[];
  engineeringDecisions: { decision: string; rationale: string }[];
  limitations: string[];
  futureImprovements: string[];
  disclaimer?: string;
  fullStackShowcase?: FullStackProjectEntry[];
}

export interface SkillGroup {
  id: string;
  name: string;
  summary: string;
  skills: string[];
}

export interface EngineeringDomain {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  technologies: string[];
  projectSlugs: string[];
  angleDeg: number;
  cx: number;
  cy: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  location: string;
  summary: string;
  highlights: string[];
  verificationNote?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  focus: string;
  details: string[];
}
