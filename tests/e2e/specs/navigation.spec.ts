import { expect, test } from '@playwright/test';
import { PortfolioPage, SECTIONS } from '../pages/PortfolioPage';

test.describe('Section navigation', () => {
  let portfolio: PortfolioPage;

  test.beforeEach(async ({ page }) => {
    portfolio = new PortfolioPage(page);
    await portfolio.goto();
  });

  test('the navbar has one link per section and starts with "Home" active', async () => {
    await expect(portfolio.mainNav.getByRole('link')).toHaveCount(SECTIONS.length);
    await expect(portfolio.navLink(SECTIONS[0])).toHaveAttribute('aria-current', 'location');
  });

  for (const section of SECTIONS) {
    test(`the "${section.label}" link scrolls to its section and highlights it`, async ({ page }) => {
      // Start from another section so the jump is real for "Home" too.
      if (section.id === 'home') {
        await portfolio.navigateTo(SECTIONS[SECTIONS.length - 1]!);
        await expect(portfolio.navLink(section)).not.toHaveAttribute('aria-current', 'location');
      }

      await portfolio.navigateTo(section);

      await expect(page).toHaveURL(new RegExp(`#${section.id}$`));
      await expect(portfolio.sectionHeading(section)).toBeInViewport();
      await expect(portfolio.navLink(section)).toHaveAttribute('aria-current', 'location');

      // Only one link can be active at a time.
      await expect(portfolio.mainNav.locator('[aria-current="location"]')).toHaveCount(1);
    });
  }

  test('the navbar stays visible (fixed) while scrolling', async ({ page }) => {
    await portfolio.navigateTo(SECTIONS[SECTIONS.length - 1]!);
    await expect(page.getByRole('banner')).toBeInViewport();
  });

  test('keyboard navigation: the skip link moves to the main content', async ({ page }) => {
    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Skip to content' });
    await expect(skipLink).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main-content$/);
  });
});
