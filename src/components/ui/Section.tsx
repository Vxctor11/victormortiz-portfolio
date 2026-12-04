import type { ReactNode } from 'react';
import { CheckIcon } from './Icons';

interface SectionProps {
  id: string;
  title: string;
  eyebrow: string;
  children: ReactNode;
}

export function Section({ id, title, eyebrow, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="flex items-center gap-2 font-mono text-sm font-medium text-rose-700 dark:text-rose-400">
          <CheckIcon width={16} height={16} />
          {eyebrow}
        </p>
        <h2 id={headingId} className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
