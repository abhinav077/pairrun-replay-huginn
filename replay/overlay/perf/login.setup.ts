import { expect, test as setup } from '@playwright/test';

// The user the app's own seeds make, with the password from app.build, for a throwaway database only.
setup('log in', async ({ page }) => {
  await page.goto('/users/sign_in');
  await page.locator('input[name="user[login]"]').fill('admin');
  await page.locator('input[name="user[password]"]').fill('pairrun-test-only');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).not.toHaveURL(/sign_in/);
});
