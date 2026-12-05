import type { Project, ProjectCategory } from '../types';

/**
 * To add a project, append an object to this array.
 * The filter categories are generated automatically from the projects.
 */
export const projects: Project[] = [
  {
    id: 'eblast-manager',
    title: 'Eblast Manager',
    description:
      'Full-stack platform that centralizes the email campaign lifecycle (request, approval, send and tracking) with role-based permissions and shareable preview links, replacing a manual Excel-based workflow.',
    category: 'Full Stack',
    stack: ['React (Vite)', 'Node.js', 'Express', 'MySQL'],
    context: 'Internal tool · Claro Puerto Rico',
    award: '2nd place, Claro Evolution Awards 2025',
  },
  {
    id: 'qr-package-tracking',
    title: 'QR Package Tracking System',
    description:
      'QR-based package tracking app that replaced a manual receiving, verification and distribution process.',
    category: 'Low-code',
    stack: ['Power Apps', 'SharePoint Lists'],
    context: 'Internal tool · Claro Puerto Rico',
  },
  {
    id: 'film-nexus',
    title: 'Film Nexus',
    description: 'Movie discovery web app with search, detail views and reviews, consuming a third-party REST API.',
    category: 'Full Stack',
    stack: ['React (Vite)', 'React Router', 'React Bootstrap', 'Axios', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    context: 'Team project · Ironhack',
  },
  {
    id: 'pokescroll',
    title: 'PokeScroll',
    description: 'Pokédex-style browser built on a public API, with infinite scroll and detail views for each entry.',
    category: 'Frontend',
    stack: ['React (Vite)', 'React Router', 'React Bootstrap', 'Tailwind CSS', 'Axios', 'json-server'],
    context: 'Team project · Ironhack',
  },
];

export const ALL_CATEGORIES = 'All' as const;

export const projectCategories: (ProjectCategory | typeof ALL_CATEGORIES)[] = [
  ALL_CATEGORIES,
  ...Array.from(new Set(projects.map((p) => p.category))),
];
