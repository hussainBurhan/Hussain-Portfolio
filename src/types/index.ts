export interface Profile {
  name: string;
  title: string;
  company: string;
  location: string;
  timezone: string;
  email: string;
  github: string;
  linkedin: string;
  image: string;
  headline: string;
  intro: string;
  availability?: string;
}

export interface Stat {
  value: string;
  label: string;
  tone: "blue" | "orange" | "plain";
}

export interface Project {
  slug: string;
  name: string;
  client: string;
  company: string;
  role: string;
  tag: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Job {
  company: string;
  role: string;
  progression?: string[];
  start: string;
  end: string;
  location: string;
  summary: string;
}

export interface Education {
  degree: string;
  institution: string;
  start: string;
  end: string;
  note?: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Program {
  name: string;
  highlights: string[];
}

export interface PortfolioData {
  profile: Profile;
  stats: Stat[];
  projects: Project[];
  experience: Job[];
  skills: Record<string, string[]>;
  education: Education[];
  certifications: Certification[];
  programs: Program[];
}

/** Content of the details dialog opened from a tile or card. */
export interface Detail {
  eyebrow: string;
  title: string;
  meta?: string;
  points: { text: string; note?: string }[];
  tags?: string[];
}
