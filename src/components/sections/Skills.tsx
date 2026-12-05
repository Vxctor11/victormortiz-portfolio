import type { CSSProperties } from 'react';
import { skillGroups } from '../../data/skills';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';

/**
 * Hover highlight in the skill's brand color (set as --brand on the chip):
 * a brand-colored outline plus a light tint of it over the chip background.
 * Text color is unchanged so it stays readable with light brands like JavaScript.
 */
const BRAND_HOVER =
  'transition-colors duration-200 hover:ring-1 hover:ring-[var(--brand)] ' +
  'hover:bg-[color-mix(in_srgb,var(--brand)_18%,var(--color-slate-100))] ' +
  'dark:hover:bg-[color-mix(in_srgb,var(--brand)_25%,var(--color-slate-800))]';

export function Skills() {
  return (
    <Section id="skills" eyebrow="skills" title="Skills">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <li key={group.id}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="h-full rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-semibold">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      style={skill.color ? ({ '--brand': skill.color } as CSSProperties) : undefined}
                      className={`rounded-md bg-slate-100 px-2.5 py-1 font-mono text-sm text-slate-800 dark:bg-slate-800 dark:text-slate-200 ${
                        skill.color ? BRAND_HOVER : ''
                      }`}
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
