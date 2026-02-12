import { test, expect } from '@playwright/test';

test('capture screenshots', async ({ page }) => {
  await page.goto('http://localhost:3000');
  
  // Wait for some content to load (e.g. Hero section)
  await page.waitForSelector('h1');

  // Light Mode - Desktop
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.screenshot({ path: 'screenshots/desktop-light-home.png', fullPage: true });

  // Dark Mode - Desktop
  // Assuming there's a theme toggle or we can set preference
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.reload();
  await page.waitForSelector('h1');
  await page.screenshot({ path: 'screenshots/desktop-dark-home.png', fullPage: true });

  // Mobile - Dark Mode
  await page.setViewportSize({ width: 375, height: 667 });
  await page.screenshot({ path: 'screenshots/mobile-dark-home.png', fullPage: true });
});
