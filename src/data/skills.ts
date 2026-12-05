import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [{ name: 'JavaScript (ES6+)' }, { name: 'SQL' }, { name: 'HTML5' }, { name: 'CSS3' }],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [{ name: 'React (Vite)' }, { name: 'React Router' }, { name: 'Bootstrap' }],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [{ name: 'Node.js' }, { name: 'Express' }, { name: 'REST APIs' }, { name: 'JWT Auth' }],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [{ name: 'MySQL' }, { name: 'MongoDB' }],
  },
  {
    id: 'tools',
    title: 'Platforms & Tools',
    skills: [{ name: 'Git / GitHub' }, { name: 'Vite' }, { name: 'npm' }, { name: 'Postman' }],
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    skills: [{ name: 'Spanish (Native)' }, { name: 'English (Fluent)' }],
  },
];
