import { test as base, expect } from '@playwright/test';

// Third-party requests are blocked so results do not depend on the network.
// Every test also fails on an uncaught error in the page.
const test = base.extend({
  page: async ({ page }, runTest) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route((url) => url.hostname !== 'localhost', (route) => route.abort());
    await runTest(page);
    expect(errors).toEqual([]);
  },
});

test('home renders', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('#install')).toBeAttached();
});

test('picking a theme updates the preview', async ({ page }) => {
  await page.goto('/');
  const picks = page.getByRole('group', { name: 'Pick a theme to preview' }).getByRole('button');
  const background = () => page.evaluate(() => document.body.style.backgroundColor);
  await expect(picks.first()).toHaveAttribute('aria-pressed', 'true');
  const before = await background();

  await picks.nth(2).click();
  await expect(picks.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(background).not.toBe(before);
});
