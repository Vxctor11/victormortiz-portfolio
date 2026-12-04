import { expect, test } from '@playwright/test';
import { ALL_CATEGORIES, projectCategories, projects } from '../../../src/data/projects';
import { ProjectsSection } from '../pages/ProjectsSection';

// Expected values come from the same data file the site uses:
// adding a project or a category keeps these tests valid.
const categories = projectCategories.filter((c) => c !== ALL_CATEGORIES);

test.describe('Project filter', () => {
  let projectsSection: ProjectsSection;

  test.beforeEach(async ({ page }) => {
    projectsSection = new ProjectsSection(page);
    await page.goto('/#projects');
  });

  test('shows every project by default with "All" selected', async () => {
    await expect(projectsSection.filterButton(ALL_CATEGORIES)).toHaveAttribute('aria-pressed', 'true');
    await expect(projectsSection.cards).toHaveCount(projects.length);
    await expect(projectsSection.resultCount).toHaveText(`Showing ${projects.length} of ${projects.length} projects`);
  });

  test('has one filter button per existing category', async () => {
    await expect(projectsSection.filterGroup.getByRole('button')).toHaveCount(projectCategories.length);
  });

  for (const category of categories) {
    test(`filtering by "${category}" shows only projects in that category`, async () => {
      const expected = projects.filter((p) => p.category === category);

      await projectsSection.filterBy(category);

      await expect(projectsSection.filterButton(category)).toHaveAttribute('aria-pressed', 'true');
      await expect(projectsSection.filterButton(ALL_CATEGORIES)).toHaveAttribute('aria-pressed', 'false');
      // toHaveCount retries: it waits for the exit animation to finish.
      await expect(projectsSection.cards).toHaveCount(expected.length);
      expect((await projectsSection.visibleCategories()).map((c) => c.trim())).toEqual(expected.map(() => category));
      await expect(projectsSection.resultCount).toHaveText(`Showing ${expected.length} of ${projects.length} projects`);
    });
  }

  test('going back to "All" restores the full list', async () => {
    await projectsSection.filterBy(categories[0]!);
    await projectsSection.filterBy(ALL_CATEGORIES);
    await expect(projectsSection.cards).toHaveCount(projects.length);
  });
});
