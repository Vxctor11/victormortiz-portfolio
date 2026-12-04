import type { Locator, Page } from '@playwright/test';

/** Page Object for the hamburger menu (mobile viewport). */
export class MobileMenu {
  readonly page: Page;
  readonly toggle: Locator;
  readonly menu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.toggle = page.getByRole('button', { name: /^(Open|Close) menu$/ });
    this.menu = page.getByRole('navigation', { name: 'Mobile menu' });
  }

  link(label: string): Locator {
    return this.menu.getByRole('link', { name: label, exact: true });
  }

  async open() {
    await this.page.getByRole('button', { name: 'Open menu' }).click();
  }
}
