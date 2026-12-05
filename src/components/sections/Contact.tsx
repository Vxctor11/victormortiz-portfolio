import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from '../../data/contact';
import { profile } from '../../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../ui/Icons';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { validateContact, type ContactErrors, type ContactValues } from './contactValidation';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const FIELD_ORDER: (keyof ContactValues)[] = ['name', 'email', 'message'];
const EMPTY: ContactValues = { name: '', email: '', message: '' };

const inputClass = (hasError: boolean) =>
  `mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-500 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 ${
    hasError ? 'border-red-700 dark:border-red-400' : 'border-slate-300 dark:border-slate-700'
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-red-700 dark:text-red-400">
      {message}
    </p>
  );
}

const socialIcon = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon } as const;

export function Contact() {
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [botField, setBotField] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
    // After the first submit attempt, errors update as the user types.
    if (submitted) setErrors(validateContact(next));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const found = validateContact(values);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Nuevo mensaje de ${values.name.trim()} · victormortiz.com`,
          from_name: 'Portfolio · victormortiz.com',
          replyto: values.email.trim(),
          botcheck: botField,
          ...values,
        }),
      });
      const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (!response.ok || !result?.success) throw new Error(`HTTP ${response.status}`);
      setStatus('success');
      setValues(EMPTY);
      setErrors({});
      setSubmitted(false);
    } catch {
      setStatus('error');
    }
  };

  const errorCount = Object.keys(errors).length;
  const hasEmail = profile.email.includes('@');

  return (
    <Section id="contact" eyebrow="contact" title="Contact">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            Have a role or a project in mind? Send me a message through the form or find me on:
          </p>
          <ul className="mt-6 space-y-3">
            {profile.socials.map((social) => {
              const Icon = socialIcon[social.label];
              return (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-md font-medium text-slate-800 hover:text-rose-700 dark:text-slate-200 dark:hover:text-rose-400"
                  >
                    <Icon />
                    {social.label}
                    <span className="font-mono text-sm text-slate-600 dark:text-slate-400">/{social.handle}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              );
            })}
            <li className="inline-flex items-center gap-3 font-medium text-slate-800 dark:text-slate-200">
              <MailIcon />
              {hasEmail ? (
                <a href={`mailto:${profile.email}`} className="rounded-md hover:text-rose-700 dark:hover:text-rose-400">
                  {profile.email}
                </a>
              ) : (
                <span className="font-mono text-sm text-amber-900 dark:text-amber-200">{profile.email}</span>
              )}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            ref={formRef}
            name="contact"
            noValidate
            onSubmit={onSubmit}
            aria-label="Contact form"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <p hidden>
              <label>
                Don’t fill this out if you’re human:{' '}
                <input name="botcheck" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
              </label>
            </p>

            <div role="alert">
              {errorCount > 0 && (
                <p className="mb-5 rounded-lg border border-red-700 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-400 dark:bg-red-950/40 dark:text-red-200">
                  {errorCount === 1 ? 'Please fix the highlighted field.' : `Please fix the ${errorCount} highlighted fields.`}
                </p>
              )}
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="block font-medium">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={onChange}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={inputClass(!!errors.name)}
                />
                <FieldError id="name-error" message={errors.name} />
              </div>

              <div>
                <label htmlFor="email" className="block font-medium">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                  value={values.email}
                  onChange={onChange}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={inputClass(!!errors.email)}
                />
                <FieldError id="email-error" message={errors.email} />
              </div>

              <div>
                <label htmlFor="message" className="block font-medium">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={onChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  className={inputClass(!!errors.message)}
                />
                <FieldError id="message-error" message={errors.message} />
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              <span aria-hidden="true">*</span> Required fields
            </p>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-rose-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-rose-800 disabled:opacity-60 sm:w-auto dark:bg-rose-400 dark:text-slate-950 dark:hover:bg-rose-300"
            >
              {status === 'submitting' ? 'Sending…' : 'Send message'}
            </button>

            <div role="status">
              {status === 'success' && (
                <p className="mt-4 rounded-lg border border-emerald-700 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/40 dark:text-emerald-100">
                  Thanks! Your message was sent successfully.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-4 rounded-lg border border-red-700 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-400 dark:bg-red-950/40 dark:text-red-200">
                  Your message couldn’t be sent. Please try again or reach me on LinkedIn.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
