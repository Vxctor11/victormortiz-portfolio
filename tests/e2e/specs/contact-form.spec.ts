import { expect, test } from '@playwright/test';
import { ContactForm } from '../pages/ContactForm';

const VALID = {
  name: 'Ana Tester',
  email: 'ana.tester@example.com',
  message: 'Hi, I’m interested in your profile for a QA role.',
};

test.describe('Contact form', () => {
  let form: ContactForm;

  test.beforeEach(async ({ page }) => {
    form = new ContactForm(page);
    await page.goto('/#contact');
  });

  test('empty: shows an accessible error for each required field and does not submit', async ({ page }) => {
    const requests = await form.mockFormSubmission();

    await form.submit.click();

    await expect(form.errorSummary).toHaveText('Please fix the 3 highlighted fields.');
    await expect(form.errorFor('name')).toHaveText('Please enter your name.');
    await expect(form.errorFor('email')).toHaveText('Please enter your email.');
    await expect(form.errorFor('message')).toHaveText('Please enter a message.');

    // Each field is marked invalid and linked to its error message.
    for (const [field, locator] of [
      ['name', form.name],
      ['email', form.email],
      ['message', form.message],
    ] as const) {
      await expect(locator).toHaveAttribute('aria-invalid', 'true');
      await expect(locator).toHaveAttribute('aria-describedby', `${field}-error`);
    }

    // Focus moves to the first invalid field.
    await expect(form.name).toBeFocused();
    await page.waitForTimeout(300);
    expect(requests).toHaveLength(0);
  });

  test('invalid email: shows the error only on the email field and does not submit', async ({ page }) => {
    const requests = await form.mockFormSubmission();

    await form.fill({ ...VALID, email: 'ana.tester@' });
    await form.submit.click();

    await expect(form.errorFor('email')).toHaveText('Please enter a valid email, e.g. name@domain.com.');
    await expect(form.email).toHaveAttribute('aria-invalid', 'true');
    await expect(form.email).toBeFocused();
    await expect(form.errorFor('name')).toHaveCount(0);
    await expect(form.errorFor('message')).toHaveCount(0);
    await expect(form.errorSummary).toHaveText('Please fix the highlighted field.');

    await page.waitForTimeout(300);
    expect(requests).toHaveLength(0);
  });

  test('the error disappears once the field is fixed', async () => {
    await form.fill({ ...VALID, email: 'not-an-email' });
    await form.submit.click();
    await expect(form.errorFor('email')).toBeVisible();

    await form.fill({ email: VALID.email });
    await expect(form.errorFor('email')).toHaveCount(0);
    await expect(form.email).toHaveAttribute('aria-invalid', 'false');
  });

  test('valid: submits to Web3Forms, confirms it and clears the form', async () => {
    const requests = await form.mockFormSubmission(200);

    await form.fill(VALID);
    await form.submit.click();

    await expect(form.status).toHaveText('Thanks! Your message was sent successfully.');
    expect(requests).toHaveLength(1);

    const request = requests[0]!;
    expect(request.method()).toBe('POST');
    expect(request.headers()['content-type']).toBe('application/json');
    const body = request.postDataJSON() as Record<string, string>;
    expect(body.access_key).toBeTruthy();
    expect(body.botcheck).toBe('');
    expect(body.subject).toBe(`Nuevo mensaje de ${VALID.name} · victormortiz.com`);
    expect(body.replyto).toBe(VALID.email);
    expect(body.name).toBe(VALID.name);
    expect(body.email).toBe(VALID.email);
    expect(body.message).toBe(VALID.message);

    await expect(form.name).toHaveValue('');
    await expect(form.email).toHaveValue('');
    await expect(form.message).toHaveValue('');
    await expect(form.errorSummary).toBeEmpty();
  });

  test('valid but the server fails: reports the error and keeps the data', async () => {
    await form.mockFormSubmission(500);

    await form.fill(VALID);
    await form.submit.click();

    await expect(form.status).toContainText('couldn’t be sent');
    await expect(form.name).toHaveValue(VALID.name);
    await expect(form.email).toHaveValue(VALID.email);
  });
});
