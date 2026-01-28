// spec: specs/orangehrm-test-plan.md
// scenario: 1.1. Login with valid credentials

import { test, expect } from '@playwright/test';

test.describe('Authentication & Login', () => {
  test('Login with valid credentials', async ({ page }) => {
    // 1. Navigate to https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // Wait for login page to fully load
    await new Promise(f => setTimeout(f, 2 * 1000));

    // 2. Verify the login page is displayed with username and password fields
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // 3. Verify the login credentials are visible: Username: Admin, Password: admin123
    await expect(page.getByText('Username : Admin')).toBeVisible();
    await expect(page.getByText('Password : admin123')).toBeVisible();

    // Verify all form fields are visible
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 4. Enter 'Admin' in the Username field
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');

    // 5. Enter 'admin123' in the Password field
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');

    // 6. Click the 'Login' button
    await page.getByRole('button', { name: 'Login' }).click();

    // 7. Wait for page to load and redirect to dashboard
    await page.waitForURL('**/dashboard/index');

    // Verify user is successfully authenticated and redirected to the dashboard
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await expect(page.getByText('Time at Work')).toBeVisible();
    await expect(page.getByText('Admin')).toBeVisible();
  });
});
