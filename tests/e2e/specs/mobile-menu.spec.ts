import { expect, test } from '@playwright/test';
import { PortfolioPage, SECTIONS } from '../pages/PortfolioPage';
import { MobileMenu } from '../pages/MobileMenu';

// This file only runs in the "mobile-375" project (375px viewport), see playwright.config.ts.
test.describe('Mobile menu (375px)', () => {
  let portfolio: PortfolioPage;
  let menu: MobileMenu;

  test.beforeEach(async ({ page }) => {
    portfolio = new PortfolioPage(page);
    menu = new MobileMenu(page);
    await portfolio.goto();
  });

  test('the viewport is 375px wide with no horizontal scroll', async ({ page }) => {
    expect(page.viewportSize()?.width).toBe(375);
    expect(await portfolio.horizontalOverflow()).toBeLessThanOrEqual(0);
  });

  test('desktop navigation is hidden and the menu starts closed', async () => {
    await expect(portfolio.mainNav).toBeHidden();
    await expect(menu.toggle).toBeVisible();
    await expect(menu.toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menu.menu).toBeHidden();
  });

  test('opens and closes with the hamburger button', async () => {
    await menu.open();
    await expect(menu.toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.toggle).toHaveAccessibleName('Close menu');
    await expect(menu.menu).toBeVisible();
    await expect(menu.menu.getByRole('link')).toHaveCount(SECTIONS.length);

    await menu.toggle.click();
    await expect(menu.toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menu.menu).toBeHidden();
  });

  test('choosing a section navigates to it and closes the menu', async ({ page }) => {
    const target = SECTIONS.find((s) => s.id === 'projects')!;
    await menu.open();
    await menu.link(target.label).click();

    await expect(menu.menu).toBeHidden();
    await expect(page).toHaveURL(/#projects$/);
    await expect(portfolio.sectionHeading(target)).toBeInViewport();
  });

  test('Escape closes the menu and returns focus to the button', async ({ page }) => {
    await menu.open();
    await expect(menu.menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu.menu).toBeHidden();
    await expect(menu.toggle).toBeFocused();
  });
});
