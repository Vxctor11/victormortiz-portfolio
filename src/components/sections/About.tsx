import { education, profile } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

export function About() {
  return (
    <Section id="about" eyebrow="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-4 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="text-lg font-semibold">Education</h3>
          <ul className="mt-4 space-y-4">
            {education.map((item) => (
              <li
                key={item.id}
                className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-semibold">{item.title}</p>
                <p className="text-slate-700 dark:text-slate-300">{item.institution}</p>
                <p className="mt-1 font-mono text-sm text-slate-600 dark:text-slate-400">{item.year}</p>
                {item.detail && <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{item.detail}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
