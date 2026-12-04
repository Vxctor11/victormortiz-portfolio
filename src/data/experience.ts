import type { ExperienceItem } from '../types';

/** Ordered from most recent to oldest. */
export const experience: ExperienceItem[] = [
  {
    id: 'claro',
    role: 'Broadband Technical Support Specialist',
    team: 'Internal Tools & Automation',
    company: 'Claro Puerto Rico',
    location: 'Guaynabo, PR',
    start: 'Jun 2025',
    end: 'Present',
    highlights: [
      'Design, build, debug and maintain internal web applications for business teams using React (Vite), Node.js/Express and MySQL.',
      'Built Eblast Manager, a full-stack platform that centralizes the email campaign lifecycle with role-based permissions and shareable preview links, replacing a manual Excel-based workflow. Awarded 2nd place at the Claro Evolution Awards 2025.',
      'Create responsive HTML email components across Outlook, Gmail and mobile clients to catch rendering issues before campaigns are sent.',
      'Built a QR-based package tracking system, replacing a manual receiving, verification and distribution process.',
    ],
  },
  {
    id: 'freelance',
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    location: 'Remote',
    start: 'Jul 2024',
    end: 'Oct 2024',
    highlights: [
      'Gathered requirements directly from clients and translated them into technical solutions.',
      'Developed server-side logic, databases and REST APIs connecting frontend and backend layers.',
      'Debugged and maintained client applications, resolving performance and security issues.',
    ],
  },
  {
    id: 'cooperativa',
    role: 'EDP Officer',
    company: 'Cooperativa La Sagrada Familia',
    location: 'Corozal, PR',
    start: 'Sep 2023',
    end: 'May 2024',
    highlights: [
      'Validated data integrity across internal systems and ensured compliance with internal policies and regulations.',
      'Queried and updated records in the cooperative’s SQL database to resolve member account and loan issues.',
      'Documented incidents and worked with other teams to improve operational processes.',
      'Provided technical support to internal users, troubleshooting hardware, software and system access issues.',
    ],
  },
];
