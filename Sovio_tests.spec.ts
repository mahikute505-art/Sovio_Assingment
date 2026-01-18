import { test, expect } from '@playwright/test';

test('login_With_Email_Valid_Credentials', async ({ page }) => {
  await page.goto('https://dev.sovio.id/');
  await page.getByRole('textbox', { name: 'test@example.com' }).click();
  await page.getByRole('textbox', { name: 'test@example.com' }).fill('mohitkute01@gmail.com');
  await page.getByRole('textbox', { name: '••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••' }).fill('Mohitk@01');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.goto('https://dev.sovio.id/dashboard');
  await page.getByRole('button', { name: 'M' }).click();
  await page.getByRole('menuitem', { name: 'Log out ⇧⌘Q' }).click();
});

test('login_With_Email_Invalid_Credentials', async ({ page }) => {
  await page.goto('https://dev.sovio.id/sign-in');
  await page.getByRole('textbox', { name: 'test@example.com' }).click();
  await page.getByRole('textbox', { name: 'test@example.com' }).fill('mohitkute@gmail.com');
  await page.getByRole('textbox', { name: '••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••' }).fill('Mohitk@01');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'test@example.com' }).click();
  await page.getByRole('textbox', { name: 'test@example.com' }).press('ArrowRight');
  await page.getByRole('textbox', { name: 'test@example.com' }).fill('mohitkute01@gmail.com');
  await page.getByRole('textbox', { name: '••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••' }).fill('Mohitk@0k');
  await page.getByRole('button', { name: 'Sign in' }).click();
});

// ----------------- Test cases using passkey  ---------------------

test('validate passkey login', async ({ page }) => {
  
await page.goto('https://dev.sovio.id/sign-in');
await page.getByRole('button', { name: 'Passkey' }).click();
await page.getByRole('textbox', { name: 'test@example.com' }).click();
await page.getByRole('textbox', { name: 'test@example.com' }).fill('mohitkute01@gmail.com');
await page.getByRole('button', { name: 'Continue with passkey' }).click();
});

test('Invalidate email login', async ({ page }) => {

await page.goto('https://dev.sovio.id/sign-in');
await page.getByRole('link', { name: 'Create one' }).click();
await page.getByRole('textbox', { name: 'Enter your email' }).click();
await page.getByRole('textbox', { name: 'Enter your email' }).fill('mohitkute01@gmail.com');
await page.getByRole('textbox', { name: 'Enter your email' }).click();
await page.locator('form').click();
await page.getByRole('button', { name: 'Continue with email' }).click();
await page.getByRole('button', { name: 'Dismiss' }).click();
});