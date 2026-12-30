import { expect, test } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

test('keyboard, zoom groups, tab panels and synchronized reels', async ({ page }) => {
  await page.goto('/');
  const zoom = page.locator('casoon-image-zoom').first();
  await zoom.locator('.zoom-trigger').click();
  await expect(zoom.locator('dialog')).toBeVisible();
  await expect(zoom.locator('dialog img')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(zoom.locator('[data-counter]')).toHaveText('2 / 3');
  await page.keyboard.press('+');
  await expect(zoom.locator('[data-pan=reset]')).toHaveText('150%');
  await page.keyboard.press('Escape');
  await expect(zoom.locator('.zoom-trigger')).toBeFocused();

  const tabs = page.getByRole('tab');
  await tabs.first().press('ArrowRight');
  await expect(tabs.last()).toBeFocused();
  await expect(page.locator('[data-diff="+"]')).toBeVisible();
  await tabs.last().press('Home');
  await expect(page.locator('[data-highlight]')).toHaveCount(2);

  const reels = page.locator('casoon-horizontal-reel[data-sync]');
  await reels.first().locator('.reel-track').press('ArrowRight');
  await expect(reels.last().locator('progress')).toHaveAttribute('value', '2');
  await reels.first().locator('.thumbnails button').last().click();
  await expect(reels.last().locator('progress')).toHaveAttribute('value', '3');
  await expect(reels.first().locator('[aria-current]')).toHaveCount(1);
});

test('motion preferences, chapter tracking and print canvases', async ({ page }) => {
  await page.goto('/');
  const story = page.locator('casoon-scroll-story');
  await expect(story).not.toHaveAttribute('data-sticky');
  await expect(page.locator('casoon-image-sequence')).not.toHaveAttribute('data-active');
  await expect(page.locator('.markers i')).toHaveCount(await page.locator('main h2').count());
  await page.locator('#druck').scrollIntoViewIfNeeded();
  await expect(page.locator('casoon-print-image[data-rendered]')).toHaveCount(2);
  await expect(page.locator('#druck casoon-image-dither.is-rendered')).toHaveCount(2);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(story).toHaveAttribute('data-sticky', '');
  await story.locator('section').nth(1).evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(story.locator('.visual').nth(1)).toBeVisible();
  await expect(story.locator('.visual').first()).not.toBeVisible();
  await story.locator('.ba-toggle').click();
  await story.locator('section').last().evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(story.locator('.visual').last()).toBeVisible();
  const sequence = page.locator('casoon-image-sequence');
  await sequence.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect.poll(() => sequence.evaluate(el => el.querySelector('img')!.src !== JSON.parse((el as HTMLElement).dataset.frames!)[0])).toBe(true);
});

test('ClientRouter navigation reinitializes controls', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('link', { name: 'API & Docs', exact: true }).click();
  await expect(page.locator('casoon-toc')).toBeVisible();
  await page.getByRole('link', { name: 'Specimen', exact: true }).click();
  const compare = page.locator('casoon-image-compare');
  await compare.locator('[data-pan=in]').click();
  await compare.locator('[data-viewport]').press('ArrowLeft');
  for (const img of await compare.locator('img').all()) {
    await expect(img).toHaveAttribute('style', /translate\(8%.*scale\(1\.5\)/);
  }
  const sliders = page.locator('casoon-before-after[data-sync] input');
  await sliders.first().press('End');
  await expect(sliders.last()).toHaveValue('100');
  expect(errors).toEqual([]);
});

test('touch interaction on narrow screens', async ({ browser, browserName }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('casoon-margin-note details')).not.toHaveAttribute('open');
  await page.locator('casoon-margin-note summary').tap();
  await expect(page.locator('casoon-margin-note details')).toHaveAttribute('open', '');
  await page.locator('.ba-toggle').tap();
  await expect(page.locator('.ba-toggle')).toHaveText('Entwurf zeigen');
  await page.locator('.casoon-hotspots ol button').first().tap();
  await expect(page.locator('.hs-popover').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('.zoom-trigger').first().tap();
  const view = page.locator('dialog[open] [data-viewport]');
  await expect(view.locator('img')).toBeVisible();
  if (browserName === 'chromium') {
    const session = await page.context().newCDPSession(page);
    const box = (await view.boundingBox())!;
    const points = (distance: number) => [-1, 1].map((side, id) => ({
      id, x: box.x + box.width / 2 + side * distance, y: box.y + box.height / 2,
    }));
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points(30) });
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: points(60) });
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect(page.locator('dialog[open] [data-pan=reset]')).toHaveText('200%');
  }
  await page.close();
});

test('static fallback keeps stories and code readable', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto('/');
  await expect(page.locator('casoon-scroll-story .zoom-trigger img').first()).toBeVisible();
  await expect(page.locator('casoon-scroll-story .zoom-trigger img').last()).toBeVisible();
  await expect(page.locator('[role=tabpanel]:visible')).toHaveCount(2);
  await expect(page.locator('table caption')).toHaveText('Exportprofile');
  await page.close();
});

test('scrolling advances the text marker and reduced motion keeps it complete', async ({ page }) => {
  await page.goto('/');
  const mark = page.locator('mark');
  const width = () => mark.evaluate(el => parseFloat(getComputedStyle(el).backgroundSize));
  expect(await width()).toBe(100);
  if (!await page.evaluate(() => CSS.supports('animation-timeline: view()'))) return;
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('casoon-scroll-story')).toHaveAttribute('data-sticky', '');
  const place = (fraction: number) => mark.evaluate((el, fraction) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - innerHeight * fraction, behavior: 'instant' });
  }, fraction);
  await place(.9);
  await expect.poll(width).toBeLessThan(50);
  await place(.4);
  await expect.poll(width).toBeGreaterThan(99);
});
