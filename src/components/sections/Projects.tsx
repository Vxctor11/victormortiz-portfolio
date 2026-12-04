import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useState, type ReactNode } from 'react';
import { ALL_CATEGORIES, projectCategories, projects } from '../../data/projects';
import type { Project } from '../../types';
import { ExternalIcon, GitHubIcon } from '../ui/Icons';
import { Section } from '../ui/Section';

type Filter = (typeof projectCategories)[number];

const isUrl = (value?: string): value is string => !!value && /^https?:\/\//.test(value);

function ProjectLink({ href, label, icon }: { href?: string; label: string; icon: ReactNode }) {
  if (!href) return null;
  if (!isUrl(href)) {
    // Visible placeholder until there is a real URL
    return <span className="font-mono text-sm text-amber-900 dark:text-amber-200">{href}</span>;
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-rose-700 underline-offset-4 hover:underline dark:text-rose-400"
    >
      {icon}
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const hasLinks = project.repoUrl || project.demoUrl;
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <p className="font-mono text-xs font-medium tracking-wide text-rose-700 uppercase dark:text-rose-400">
        {project.category}
      </p>
      <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
      {project.context && <p className="text-sm text-slate-600 dark:text-slate-400">{project.context}</p>}
      <p className="mt-2 flex-1 text-slate-700 dark:text-slate-300">{project.description}</p>
      {project.award && (
        <p className="mt-3 inline-flex self-start rounded-md bg-amber-100 px-2 py-1 text-sm font-medium text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
          <span aria-hidden="true">🏆</span> {project.award}
        </p>
      )}
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-800 dark:bg-slate-800 dark:text-slate-200"
          >
            {tech}
          </li>
        ))}
      </ul>
      {(hasLinks || project.privateNote) && (
        <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <ProjectLink href={project.demoUrl} label="Live demo" icon={<ExternalIcon width={16} height={16} />} />
          <ProjectLink href={project.repoUrl} label="Repository" icon={<GitHubIcon width={16} height={16} />} />
          {project.privateNote && (
            <span className="text-sm text-slate-600 dark:text-slate-400">{project.privateNote}</span>
          )}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>(ALL_CATEGORIES);
  const reduceMotion = useReducedMotion();
  const visible = filter === ALL_CATEGORIES ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" eyebrow="projects" title="Projects">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {projectCategories.map((category) => {
          const selected = category === filter;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                selected
                  ? 'border-rose-700 bg-rose-700 text-white dark:border-rose-400 dark:bg-rose-400 dark:text-slate-950'
                  : 'border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        Showing {visible.length} of {projects.length} projects
      </p>

      <m.ul layout={!reduceMotion} aria-label="Project list" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <m.li
              key={project.id}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={project} />
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </Section>
  );
}
