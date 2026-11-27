export type NavSection = 'home' | 'about' | 'projects' | 'simulations' | 'credentials' | 'contact';

export interface Project {
  id: string;
  tabLabel: string;
  badgeCategory: string;
  badgeAward?: string;
  title: string;
  subtitle: string;
  date: string;
  tagline: string;
  category: string;
  platform: string;
  theme: 'dark' | 'yellow' | 'blue' | 'emerald' | 'purple';
  previewImage: string;
  previewAlt: string;
  previewBadgeText: string;
  techStack: string[];
  stats?: { label: string; value: string }[];
  overview: string;
  challenge: string;
  solution: string;
  keyFeatures: string[];
  designHighlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  mockDisplay?: {
    header: string;
    subHeader: string;
    metrics: { label: string; value: string; desc?: string }[];
    statusBadge?: string;
  };
}

export interface Credential {
  id: string;
  category: 'championship' | 'certification' | 'academic' | 'internship' | 'language';
  title: string;
  subtitle: string;
  rankBadge: string;
  issuer: string;
  date: string;
  description: string;
  tags: string[];
  credentialNumber: string;
  verifiedLabel: string;
  recipient?: string;
  signatory?: string;
  overview?: string;
  statusDokumen?: string;
}

export interface TechItem {
  name: string;
  level: 'Bisa Digunakan' | 'Mahir' | 'Menengah' | 'Familiar';
  status: 'Aktif Digunakan' | 'Proyek & KP' | 'Riset Skripsi';
  description: string;
}

export interface TechCategory {
  title: string;
  icon: string;
  items: TechItem[];
}

export interface CustomBadgeData {
  name: string;
  role: string;
  location: string;
  idNumber: string;
  issueDate: string;
  photoUrl: string;
  lanyardColor: string;
  accessLevel: string;
}
