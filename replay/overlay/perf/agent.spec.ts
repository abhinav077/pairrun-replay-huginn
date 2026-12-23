import { expect, test } from '@playwright/test';

test('agent', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/agents/20');
    await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
  });
});
