const { createRequire } = require('node:module');
const { spawn } = require('node:child_process');
const { mkdir, writeFile, mkdtemp } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const runtimeRequire = createRequire('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright/package.json');
const { chromium } = runtimeRequire('playwright');
const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const output = join(__dirname, 'prototypes', 'screenshots');
  await mkdir(output, { recursive: true });
  const profile = await mkdtemp(join(tmpdir(), 'mid-prototype-qa-'));
  const child = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=9224', '--remote-debugging-address=127.0.0.1', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', 'about:blank'], { windowsHide: true, stdio: 'ignore' });
  let browser;
  try {
    for (let retry = 0; retry < 40; retry++) {
      try { browser = await chromium.connectOverCDP('http://127.0.0.1:9224'); break; } catch { await pause(250); }
    }
    if (!browser) throw new Error('Cannot connect to isolated headless browser');
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    const errors = [];
    const failedResources = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => { if (response.status() >= 400) failedResources.push({ url: response.url(), status: response.status() }); });
    const results = [];
    for (const scheme of ['a', 'b', 'c']) {
      await page.setViewportSize({ width: 1440, height: 1000 });
      const response = await page.goto(`http://127.0.0.1:4173/${scheme}/`);
      await page.evaluate(() => document.fonts.ready);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const theme of ['light', 'dark']) {
        await page.evaluate(theme => document.documentElement.dataset.theme = theme, theme);
        await page.screenshot({ path: join(output, `${scheme}-${theme}-desktop.png`), fullPage: true });
      }
      const states = [];
      for (const width of [320, 390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: width < 500 ? 844 : 1000 });
        for (const language of ['zh', 'en']) {
          if ((await page.locator('html').getAttribute('lang')).startsWith(language) === false) await page.locator('[data-language-toggle]').click();
          const measurement = await page.evaluate(() => ({ width: innerWidth, clientWidth: document.documentElement.clientWidth, pageWidth: document.documentElement.scrollWidth, overflowing: [...document.querySelectorAll('main *')].filter(element => { const r = element.getBoundingClientRect(); return !(element instanceof SVGElement) && r.width > 0 && (r.right > document.documentElement.clientWidth + 1 || r.left < -1) && getComputedStyle(element).position !== 'absolute'; }).slice(0, 6).map(element => element.tagName + '.' + element.className) }));
          states.push({ width, language, ...measurement });
        }
      }
      await page.setViewportSize({ width: 390, height: 844 });
      if ((await page.locator('html').getAttribute('lang')) === 'en') await page.locator('[data-language-toggle]').click();
      await page.evaluate(() => document.documentElement.dataset.theme = document.documentElement.dataset.scheme === 'b' ? 'dark' : 'light');
      await page.screenshot({ path: join(output, `${scheme}-mobile.png`), fullPage: true });
      await page.locator('[data-language-toggle]').click();
      await page.screenshot({ path: join(output, `${scheme}-mobile-en.png`), fullPage: true });
      const before = await page.locator('html').getAttribute('data-theme');
      await page.locator('[data-theme-toggle]').click();
      const after = await page.locator('html').getAttribute('data-theme');
      const brokenAnchors = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].filter(link => !document.getElementById(link.getAttribute('href').slice(1))).map(link => link.getAttribute('href')));
      results.push({ scheme, status: response.status(), themeToggle: before !== after, brokenAnchors, states });
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('http://127.0.0.1:4173/');
    await page.evaluate(() => document.fonts.ready);
    await pause(400);
    await page.screenshot({ path: join(output, 'overview-desktop.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ path: join(output, 'overview-mobile.png'), fullPage: true });
    const report = { browser: 'Local Chrome, isolated temporary profile', errors, failedResources, results };
    await writeFile(join(output, 'qa-report.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report));
    await context.close();
  } finally {
    if (browser) await browser.close();
    child.kill();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
