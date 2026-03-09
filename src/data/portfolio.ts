/**
 * Portfolio Data — Single source of truth for all portfolio content.
 * Modify only this file to update all sections of the portfolio.
 * Sections with empty arrays or missing data will be automatically hidden.
 */

/* ───────────────────── Types ───────────────────── */

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title: string;
  subtitle: string;
  emails: string[];
  phone?: string;
  location: string;
  avatar: string;
  availabilityBadge: string;
  aboutParagraphs: string[];
}

export interface Stat {
  label: string;
  value: string;
}

export interface SkillCategory {
  icon: string;       // Lucide icon key
  title: string;
  skills: string[];
}

export interface SoftSkill {
  icon: string;
  name: string;
  description: string;
}

export interface Education {
  period: string;
  degree: string;
  field: string;
  institution: string;
  institutionUrl?: string;
  description: string;
  isLatest?: boolean;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  description: string;
  isCurrent?: boolean;
}

export interface Publication {
  year: string;
  title: string;
  url?: string;
  journal: string;
  authors: string;
  doi?: string;
  isFirstAuthor: boolean;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  url?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  type?: string;       // 'Course' | 'Certificate' | 'Specialization'
  skills?: string[];
  credentialUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;        // Lucide icon key
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

/* ───────────────────── Data ───────────────────── */

export const personalInfo: PersonalInfo = {
  firstName: 'Rim',
  lastName: 'Benaich',
  title: 'Étudiante en Informatique',
  subtitle: 'Passionnée par le développement web, la programmation et les nouvelles technologies.',
  emails: ['r.benaich@esisa.ac.ma'],
  phone: undefined,
  location: 'Fès, Maroc',
  avatar: 'https://avatars.githubusercontent.com/u/257120827?v=4',
  availabilityBadge: 'Disponible pour un stage',
  aboutParagraphs: [
    "Étudiante en informatique à l'ESISA (École Supérieure d'Ingénierie en Sciences Appliquées) à Fès, je suis passionnée par le développement logiciel et les technologies web modernes.",
    "Je m'intéresse particulièrement au développement front-end et back-end, avec une volonté constante d'apprendre de nouveaux frameworks et outils pour créer des applications performantes et élégantes.",
    "Curieuse et motivée, je cherche à consolider mes compétences à travers des projets concrets et des expériences pratiques dans le domaine du numérique.",
    "Mon objectif est de devenir une développeuse full-stack accomplie, capable de concevoir des solutions innovantes et de contribuer à des projets ambitieux.",
  ],
};

export const stats: Stat[] = [
  { label: 'Projets Réalisés', value: '2+' },
  { label: 'Technologies', value: '8+' },
  { label: "Années d'Études", value: '2+' },
  { label: 'Contributions GitHub', value: '36+' },
];

export const technicalSkills: SkillCategory[] = [
  {
    icon: 'code',
    title: 'Langages de Programmation',
    skills: ['JavaScript', 'HTML', 'CSS', 'Python', 'Java', 'C'],
  },
  {
    icon: 'layout',
    title: 'Développement Web',
    skills: ['Astro', 'React', 'Node.js', 'Responsive Design'],
  },
  {
    icon: 'database',
    title: 'Bases de Données',
    skills: ['MySQL', 'SQL', 'MongoDB'],
  },
  {
    icon: 'terminal',
    title: 'Outils & DevOps',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'npm'],
  },
];

export const softSkills: SoftSkill[] = [
  { icon: 'users', name: 'Travail d\'équipe', description: 'Collaboration efficace et communication claire au sein d\'un groupe.' },
  { icon: 'lightbulb', name: 'Résolution de problèmes', description: 'Capacité à analyser et trouver des solutions créatives.' },
  { icon: 'clock', name: 'Gestion du temps', description: 'Organisation et priorisation des tâches pour respecter les délais.' },
  { icon: 'book-open', name: 'Apprentissage continu', description: 'Curiosité et envie constante de découvrir de nouvelles technologies.' },
];

export const education: Education[] = [
  {
    period: '2023 — Présent',
    degree: 'Cycle Ingénieur en Informatique',
    field: 'Génie Logiciel & Systèmes d\'Information',
    institution: 'ESISA — École Supérieure d\'Ingénierie en Sciences Appliquées',
    institutionUrl: 'https://esisa.ac.ma',
    description: 'Formation approfondie en développement logiciel, bases de données, réseaux, algorithmique et génie logiciel. Projets pratiques en développement web et programmation.',
    isLatest: true,
  },
  {
    period: '2021 — 2023',
    degree: 'Baccalauréat Sciences Mathématiques',
    field: 'Sciences Mathématiques',
    institution: 'Lycée, Fès',
    description: 'Formation solide en mathématiques, physique et sciences, constituant une base rigoureuse pour les études d\'ingénierie.',
  },
];

/** Optional — leave empty if no experience */
export const experience: Experience[] = [];

/** Optional — leave empty if no publications */
export const publications: Publication[] = [];

export const projects: Project[] = [
  {
    title: 'Todo App',
    description: 'Application de gestion de tâches avec authentification utilisateur, interface moderne et fonctionnalités CRUD complètes. Développée en JavaScript vanilla avec un design responsive.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Responsive'],
    url: 'https://github.com/RIM29007/todo-app',
  },
  {
    title: 'Portfolio Personnel',
    description: 'Site portfolio moderne construit avec Astro, présentant mes compétences, projets et parcours académique. Design glassmorphism, thème sombre/clair, chatbot IA intégré.',
    tags: ['Astro', 'TypeScript', 'CSS', 'Vercel'],
    url: 'https://github.com/RIM29007/My-portfolio',
  },
];

/** Optional — leave empty if no certifications */
export const certifications: Certification[] = [];

export const socialLinks: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/RIM29007', icon: 'github' },
  { platform: 'LinkedIn', url: 'https://ma.linkedin.com/in/rim-benaich-5836b8397', icon: 'linkedin' },
  { platform: 'Email', url: 'mailto:r.benaich@esisa.ac.ma', icon: 'mail' },
];

/* ───────────────────── Dynamic Nav ───────────────────── */

function buildNavItems(): NavItem[] {
  const items: NavItem[] = [
    { label: 'Accueil', href: '#hero', icon: 'home' },
    { label: 'À propos', href: '#about', icon: 'user' },
    { label: 'Compétences', href: '#skills', icon: 'sparkles' },
    { label: 'Éducation', href: '#education', icon: 'graduation-cap' },
  ];

  if (experience.length > 0) {
    items.push({ label: 'Expérience', href: '#experience', icon: 'briefcase' });
  }
  if (publications.length > 0) {
    items.push({ label: 'Publications', href: '#publications', icon: 'file-text' });
  }
  if (certifications.length > 0) {
    items.push({ label: 'Certifications', href: '#certifications', icon: 'award' });
  }

  items.push({ label: 'Projets', href: '#projects', icon: 'folder-open' });
  items.push({ label: 'Contact', href: '#contact', icon: 'send' });

  return items;
}

export const navItems: NavItem[] = buildNavItems();
