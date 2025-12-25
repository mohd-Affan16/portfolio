export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveLink?: string;
  repoLink?: string;
  image: string;
  highlight?: boolean;
  category: string;
  gallery?: string[];
  features?: string[];
  linkedinPost?: string;
  achievements?: string[];
  techStack?: string[];
  lessons?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  link?: string;
  skills: string[];
}

export interface Skill {
  name: string;
  category: 'Front-End' | 'Back-End/Hardware' | 'Tools' | 'Soft Skills';
  icon?: string;
}

export interface TimelineItem {
  date: string;
  title: string;
  description: string;
  type: 'education' | 'milestone' | 'workshop' | 'certification';
  image?: string; // New field for custom milestone images
  relatedProjectTitle?: string;
  customModalContent?: Partial<Project>;
}