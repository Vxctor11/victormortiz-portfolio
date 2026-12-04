import { expect, type Locator, type Page } from '@playwright/test';

export const SECTIONS = [
  { id: 'home', label: 'Home', heading: 'Víctor M. Ortiz' },
  { id: 'about', label: 'About', heading: 'About me' },
  { id: 'skills', label: 'Skills', heading: 'Skills' },
  { id: 'experience', label: 'Experience', heading: 'Experience' },
  { id: 'projects', label: 'Projects', heading: 'Projects' },
  { id: 'contact', label: 'Contact', heading: 'Contact' },
] as const;

export type Section = (typeof SECTIONS)[number];

/** Page Object for the main page: navbar, sections and theme. */
export class PortfolioPage {
  readonly page: Page;
  readonly mainNav: Locator;
  readonly themeToggle: Locator;
  readonly html: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainNav = page.getByRole('navigation', { name: 'Main' });
    this.themeToggle = page.getByRole('button', { name: 'Dark mode' });
    this.html = page.locator('html');
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.page.getByRole('heading', { level: 1 })).toBeVisible();
  }

  navLink(section: Section): Locator {
    return this.mainNav.getByRole('link', { name: section.label, exact: true });
  }

  section(section: Section): Locator {
    return this.page.locator(`section#${section.id}`);
  }

  sectionHeading(section: Section): Locator {
    return this.section(section).getByRole('heading', { name: section.heading, exact: true });
  }

  async navigateTo(section: Section) {
    await this.navLink(section).click();
  }

  async storedTheme(): Promise<string | null> {
    return this.page.evaluate(() => localStorage.getItem('theme'));
  }

  async horizontalOverflow(): Promise<number> {
    return this.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  }
}
