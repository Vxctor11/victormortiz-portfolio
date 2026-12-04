import { profile } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-600 sm:flex-row sm:px-8 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono">React · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  );
}
