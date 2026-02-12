const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  
  console.log('Navigating to http://localhost:3004');
  await page.goto('http://localhost:3004');
  await page.waitForTimeout(3000); // Wait for animations and hydration
  
  // Screenshot 1: Dark mode (default)
  await page.screenshot({ path: 'full_page_dark.png', fullPage: true });
  console.log('Saved full_page_dark.png');
  
  // Toggle to light mode
  // The button has id="theme-toggle"
  const toggle = await page.$('#theme-toggle');
  if (toggle) {
    await toggle.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'full_page_light.png', fullPage: true });
    console.log('Saved full_page_light.png');
  } else {
    console.log('Theme toggle not found');
  }

  // Mobile view
  await page.setViewportSize({ width: 375, height: 667 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'mobile_view.png', fullPage: true });
  console.log('Saved mobile_view.png');

  await browser.close();
})();
