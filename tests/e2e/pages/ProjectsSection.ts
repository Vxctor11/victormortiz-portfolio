import type { Locator, Page } from '@playwright/test';

/** Page Object for the Projects section and its category filter. */
export class ProjectsSection {
  readonly root: Locator;
  readonly filterGroup: Locator;
  readonly list: Locator;
  readonly cards: Locator;
  readonly resultCount: Locator;

  constructor(page: Page) {
    this.root = page.locator('section#projects');
    this.filterGroup = this.root.getByRole('group', { name: 'Filter projects by category' });
    this.list = this.root.getByRole('list', { name: 'Project list' });
    this.cards = this.list.locator(':scope > li');
    this.resultCount = this.root.getByText(/^Showing \d+ of \d+ projects$/);
  }

  filterButton(category: string): Locator {
    return this.filterGroup.getByRole('button', { name: category, exact: true });
  }

  async filterBy(category: string) {
    await this.filterButton(category).click();
  }

  /** Category label shown on each visible card. */
  async visibleCategories(): Promise<string[]> {
    return this.cards.locator('article > p:first-child').allTextContents();
  }
}
