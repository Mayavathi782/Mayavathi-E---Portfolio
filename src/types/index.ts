export type AppRoute =
  | "/"
  | "/profiles"
  | "/home"
  | "/about"
  | "/skills"
  | "/projects"
  | "/experience"
  | "/education"
  | "/contact";

export interface NavItem {
  label: string;
  href: AppRoute;
  shortLabel?: string;
}

export interface ProfileData {
  fullName: string;
  profileName: string;
  profileRole: string;
  profileTagline: string;
  headlineRole: string;
  academicRole: string;
  tagline: string;
  homeIntro: string[];
  currentInterests: string[];
  aboutStory: string[];
  aboutInterests: string[];
  assets: {
    introVideo: string;
    portraitImage: string;
    resumePdf: string;
  };
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedinUrl?: string;
    githubUrl?: string;
    closingPrompt: string;
    closingCta: string;
    availableFor: string;
  };
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export interface ProjectVisualTheme {
  accentHex: string;
  secondaryHex: string;
  pattern: "grid" | "radar" | "horizon" | "botanical";
  genreBadge: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  overview: string;
  features: string[];
  problemStatement?: string;
  proposedSolution?: string;
  technologies?: string[];
  contribution?: string;
  githubUrl?: string;
  liveUrl?: string;
  visual: ProjectVisualTheme;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  mode: string;
  orderLabel: string;
}

export interface EducationCredential {
  level: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  program?: string;
  period?: string;
  credentials: EducationCredential[];
}

export type CertificateCategory =
  | "Hackathons & Coding"
  | "Quizzes & Assessments"
  | "Awards & Recognition";

export interface UnstopCertificate {
  id: string;
  certificateName: string;
  eventName: string;
  parentEvent?: string;
  organization: string;
  issueDate: string;
  category: CertificateCategory;
  distinction?: string;
  imagePath: string;
  previewUrl: string;
  localPdfPath?: string;
}
