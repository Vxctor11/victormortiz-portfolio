import type { Locator, Page, Request } from '@playwright/test';

/** Page Object for the contact form (Netlify Forms). */
export class ContactForm {
  readonly page: Page;
  readonly form: Locator;
  readonly name: Locator;
  readonly email: Locator;
  readonly message: Locator;
  readonly submit: Locator;
  readonly errorSummary: Locator;
  readonly status: Locator;

  constructor(page: Page) {
    this.page = page;
    this.form = page.getByRole('form', { name: 'Contact form' });
    this.name = this.form.getByLabel('Name');
    this.email = this.form.getByLabel('Email');
    this.message = this.form.getByLabel('Message');
    this.submit = this.form.getByRole('button', { name: 'Send message' });
    this.errorSummary = this.form.getByRole('alert');
    this.status = this.form.getByRole('status');
  }

  errorFor(field: 'name' | 'email' | 'message'): Locator {
    return this.form.locator(`#${field}-error`);
  }

  async fill(values: { name?: string; email?: string; message?: string }) {
    if (values.name !== undefined) await this.name.fill(values.name);
    if (values.email !== undefined) await this.email.fill(values.email);
    if (values.message !== undefined) await this.message.fill(values.message);
  }

  /**
   * Intercepts the POST to Netlify Forms (which doesn't exist locally) and answers with `status`.
   * Returns the array where captured requests accumulate.
   */
  async mockNetlifySubmission(status = 200): Promise<Request[]> {
    const captured: Request[] = [];
    await this.page.route(
      (url) => url.pathname === '/',
      async (route) => {
        if (route.request().method() !== 'POST') return route.continue();
        captured.push(route.request());
        await route.fulfill({ status, body: '' });
      },
    );
    return captured;
  }
}
