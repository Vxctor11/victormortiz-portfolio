import { expect, test } from '@playwright/test';
import { PortfolioPage } from '../pages/PortfolioPage';

test.describe('Light/dark theme', () => {
  test.describe('with the system in light mode', () => {
    test.use({ colorScheme: 'light' });

    test('follows the system preference by default (light)', async ({ page }) => {
      const portfolio = new PortfolioPage(page);
      await portfolio.goto();
      await expect(portfolio.html).not.toHaveClass(/\bdark\b/);
      await expect(portfolio.themeToggle).toHaveAttribute('aria-pressed', 'false');
      expect(await portfolio.storedTheme()).toBeNull();
    });

    test('the toggle switches to dark and the choice persists after reload', async ({ page }) => {
      const portfolio = new PortfolioPage(page);
      await portfolio.goto();

      await portfolio.themeToggle.click();
      await expect(portfolio.html).toHaveClass(/\bdark\b/);
      await expect(portfolio.themeToggle).toHaveAttribute('aria-pressed', 'true');
      expect(await portfolio.storedTheme()).toBe('dark');

      await page.reload();
      await expect(portfolio.html).toHaveClass(/\bdark\b/);
      await expect(portfolio.themeToggle).toHaveAttribute('aria-pressed', 'true');
    });

    test('switching back to light also persists', async ({ page }) => {
      const portfolio = new PortfolioPage(page);
      await portfolio.goto();

      await portfolio.themeToggle.click();
      await portfolio.themeToggle.click();
      await expect(portfolio.html).not.toHaveClass(/\bdark\b/);
      expect(await portfolio.storedTheme()).toBe('light');

      await page.reload();
      await expect(portfolio.html).not.toHaveClass(/\bdark\b/);
    });

    test('the toggle works from the keyboard', async ({ page }) => {
      const portfolio = new PortfolioPage(page);
      await portfolio.goto();
      await portfolio.themeToggle.focus();
      await page.keyboard.press('Enter');
      await expect(portfolio.html).toHaveClass(/\bdark\b/);
    });
  });

  test.describe('with the system in dark mode', () => {
    test.use({ colorScheme: 'dark' });

    test('follows the system preference by default (dark)', async ({ page }) => {
      const portfolio = new PortfolioPage(page);
      await portfolio.goto();
      await expect(portfolio.html).toHaveClass(/\bdark\b/);
      await expect(portfolio.themeToggle).toHaveAttribute('aria-pressed', 'true');
    });

    test('a saved preference takes priority over the system one', async ({ page }) => {
      await page.addInitScript(() => localStorage.setItem('theme', 'light'));
      const portfolio = new PortfolioPage(page);
      await portfolio.goto();
      await expect(portfolio.html).not.toHaveClass(/\bdark\b/);
    });
  });
});
