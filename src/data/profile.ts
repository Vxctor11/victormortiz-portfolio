import type { EducationItem, Profile } from '../types';

export const profile: Profile = {
  name: 'Víctor M. Ortiz',
  title: 'Software Developer',
  location: 'Vega Alta, Puerto Rico',
  tagline:
    'I build and maintain internal business applications with React, Node.js and MySQL, replacing manual, spreadsheet-based processes with reliable tools.',
  summary: [
    'Software developer with a B.S. in Computer Science and 2+ years of experience building and maintaining internal business applications, most recently at Claro Puerto Rico. I work across the full development lifecycle: gathering requirements, building React / Node.js / MySQL applications, and validating data integrity.',
    'I have a track record of replacing manual, spreadsheet-based processes with reliable web and low-code tools. Spanish (native), English (fluent).',
  ],
  email: 'victorortiz928@gmail.com',
  cvUrl: '/cv.pdf',
  socials: [
    { label: 'GitHub', url: 'https://github.com/Vxctor11', handle: 'Vxctor11' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/victormortiz11', handle: 'victormortiz11' },
  ],
};

export const education: EducationItem[] = [
  {
    id: 'ironhack',
    title: 'Web Development Bootcamp',
    institution: 'Ironhack',
    year: '2024',
    detail: 'Completed JavaScript labs validated by pre-built Jasmine unit tests, debugging code until all specs passed.',
  },
  {
    id: 'inter',
    title: 'B.S. Computer Science',
    institution: 'Universidad Interamericana de Puerto Rico',
    year: '2023',
  },
];
