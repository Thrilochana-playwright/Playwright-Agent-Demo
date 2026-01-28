// spec: specs/orangehrm-test-plan.md
// scenario: 1.2. Login with invalid username

import { test, expect } from '@playwright/test';

test.describe('Authentication & Login', () => {
  test('Login with invalid username', async ({ page }) => {
    // 1. Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // 2. Enter 'InvalidUser' in the Username field
    await page.getByRole('textbox', { name: 'Username' }).fill('InvalidUser');

    // 3. Enter 'admin123' in the Password field
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

    // 4. Click the 'Login' button
    await page.getByRole('button', { name: 'Login' }).click();

    // 5. Observe the error message displayed
    // Wait for the error message to appear after failed login
    await new Promise(f => setTimeout(f, 3 * 1000));

    // Verify the error message 'Invalid credentials' is visible on the page
    await expect(page.getByText('Invalid credentials')).toBeVisible();

    // Verify we are still on the login page by checking the Login heading
    await expect(page.getByText('Login')).toBeVisible();
  });
});
