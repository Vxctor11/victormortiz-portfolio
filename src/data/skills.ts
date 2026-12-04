import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [{ name: 'JavaScript (ES6+)' }, { name: 'SQL' }, { name: 'HTML5' }, { name: 'CSS3' }],
  },
  {
    id: 'frontend-backend',
    title: 'Frontend & Backend',
    skills: [{ name: 'React (Vite)' }, { name: 'Node.js' }, { name: 'Express' }, { name: 'REST APIs' }, { name: 'MySQL' }],
  },
  {
    id: 'practices',
    title: 'Patterns & Practices',
    skills: [
      { name: 'REST API Design' },
      { name: 'Role-Based Access Control' },
      { name: 'Responsive HTML Email' },
      { name: 'Data Validation' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    skills: [{ name: 'Postman (API Testing)' }],
  },
  {
    id: 'tools',
    title: 'Platforms & Tools',
    skills: [{ name: 'Git / GitHub' }],
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    skills: [{ name: 'Spanish (Native)' }, { name: 'English (Fluent)' }],
  },
];
