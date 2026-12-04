import { experience } from '../../data/experience';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function Experience() {
  return (
    <Section id="experience" eyebrow="experience" title="Experience">
      <ol className="relative ml-2 border-l-2 border-slate-200 dark:border-slate-800">
        {experience.map((job, i) => (
          <li key={job.id} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[9px] h-4 w-4 rounded-full border-2 border-rose-700 bg-slate-50 dark:border-rose-400 dark:bg-slate-950"
            />
            <Reveal delay={i * 0.08}>
              <p className="font-mono text-sm text-slate-600 dark:text-slate-400">
                {job.start} – {job.end}
              </p>
              <h3 className="mt-1 text-xl font-semibold">{job.role}</h3>
              <p className="text-slate-700 dark:text-slate-300">
                {job.company} · {job.location}
              </p>
              {job.team && <p className="text-sm text-slate-600 italic dark:text-slate-400">{job.team}</p>}
              <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-slate-700 marker:text-rose-700 dark:text-slate-300 dark:marker:text-rose-400">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
