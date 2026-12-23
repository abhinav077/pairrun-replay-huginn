import { expect, test } from '@playwright/test';

test('agents', async ({ page }) => {
  await test.step('open', async () => {
    await page.goto('/agents');
    await expect(page.getByRole('link', { name: 'Pairrun agent 40', exact: true })).toBeVisible();
  });
});
