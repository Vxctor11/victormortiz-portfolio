import { profile } from '../../data/profile';
import { CheckIcon, DownloadIcon, MailIcon } from '../ui/Icons';
import { Reveal } from '../ui/Reveal';

// Highlights taken from the résumé.
const highlights = [
  '2+ years building internal business applications',
  '2nd place, Claro Evolution Awards 2025',
  'React (Vite) · Node.js · Express · MySQL',
  'B.S. Computer Science',
];

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-mono text-sm text-slate-600 dark:text-slate-400">{profile.location}</p>
          <h1 id="home-title" className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl font-semibold text-rose-700 sm:text-2xl dark:text-rose-400">{profile.title}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">{profile.tagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-rose-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-rose-800 dark:bg-rose-400 dark:text-slate-950 dark:hover:bg-rose-300"
            >
              <DownloadIcon />
              View résumé (PDF)
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 font-semibold transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <MailIcon />
              Contact
            </a>
          </div>
        </div>

        <Reveal delay={0.1}>
          <figure className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <figcaption className="text-xs font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
              At a glance
            </figcaption>
            <ul className="mt-4 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-rose-700 dark:text-rose-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
