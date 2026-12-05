import type { SkillGroup } from '../types';

/** `color` is the brand color of each logo; it tints the chip on hover. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript (ES6+)', color: '#F7DF1E' },
      { name: 'SQL', color: '#00758F' },
      { name: 'HTML5', color: '#E34F26' },
      { name: 'CSS3', color: '#1572B6' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      { name: 'React (Vite)', color: '#61DAFB' },
      { name: 'React Router', color: '#CA4245' },
      { name: 'Bootstrap', color: '#7952B3' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    skills: [
      { name: 'Node.js', color: '#5FA04E' },
      // Express's logo is black; a mid gray stays visible in both themes.
      { name: 'Express', color: '#8A8A8A' },
      { name: 'REST APIs', color: '#009688' },
      { name: 'JWT Auth', color: '#FB015B' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MySQL', color: '#4479A1' },
      { name: 'MongoDB', color: '#47A248' },
    ],
  },
  {
    id: 'tools',
    title: 'Platforms & Tools',
    skills: [
      { name: 'Git / GitHub', color: '#F05032' },
      { name: 'Vite', color: '#646CFF' },
      { name: 'npm', color: '#CB3837' },
      { name: 'Postman', color: '#FF6C37' },
    ],
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    skills: [{ name: 'Spanish (Native)' }, { name: 'English (Fluent)' }],
  },
];
