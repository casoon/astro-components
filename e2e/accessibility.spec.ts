import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
async function violations(page: Page, include = 'body') {
  const { violations } = await new AxeBuilder({ page }).include(include).withTags(tags).analyze();
  return violations.flatMap(v => v.nodes.map(n => `${v.id}: ${n.target.join(' ')}`));
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`axe finds nothing in ${colorScheme}, with dialogs, popovers and tabs open`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/');
    await page.locator('casoon-code-frame [role=tab]').first().waitFor();
    expect(await violations(page)).toEqual([]);

    await page.getByRole('tab').last().click();
    expect(await violations(page, 'casoon-code-frame:has([role=tablist])')).toEqual([]);

    await page.locator('.hs-pin').first().click();
    await expect(page.locator('.hs-popover').first()).toBeVisible();
    expect(await violations(page, '.casoon-hotspots')).toEqual([]);
    await page.keyboard.press('Escape');

    await page.locator('.zoom-trigger').first().click();
    await expect(page.locator('dialog[open] img')).toBeVisible();
    // axe does not see ::backdrop. This is its lightest result, over a white page.
    await page.addStyleTag({ content: 'dialog[open] { background: #2c2c2e !important; }' });
    expect(await violations(page, 'dialog[open]')).toEqual([]);

    await page.goto('/docs/');
    expect(await violations(page, 'casoon-toc')).toEqual([]);
  });
}

test('comparison handle: key steps, direction and spoken value', async ({ page }) => {
  // Without the demo movement, which would change the value in between.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const range = page.locator('casoon-before-after.is-horizontal .ba-range:visible').first();
  await range.fill('50');
  await range.press('ArrowRight');
  await expect(range).toHaveValue('52');
  await range.press('Shift+ArrowLeft');
  await expect(range).toHaveValue('42');
  await expect(range).toHaveAttribute('aria-valuetext', /^42 % \S/);
  // Down moves a vertical handle down in every engine.
  await range.evaluate(el => {
    const host = el.closest('casoon-before-after')!;
    const copy = host.cloneNode(true) as HTMLElement;
    copy.classList.replace('is-horizontal', 'is-vertical');
    copy.id = 'vertical';
    host.after(copy);
  });
  const vertical = page.locator('#vertical .ba-range');
  await vertical.press('ArrowDown');
  await expect(vertical).toHaveValue('44');
});

test('image tools: names, panning by click and low windows', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 256 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const zoom = page.locator('casoon-image-zoom').first();
  const alt = await zoom.locator('.zoom-trigger img').getAttribute('alt');
  await expect(zoom.locator('.zoom-trigger')).toHaveAccessibleName(new RegExp(alt!.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  await zoom.locator('.zoom-trigger').click();
  const reset = zoom.locator('[data-pan=reset]');
  await reset.scrollIntoViewIfNeeded();
  await expect(reset).toBeInViewport();
  await zoom.locator('[data-pan=in]').click();
  await expect(reset).toHaveAccessibleName(/: 150%$/);
  await page.keyboard.press('Escape');

  await page.setViewportSize({ width: 1000, height: 800 });
  const compare = page.locator('casoon-image-compare');
  await compare.locator('[data-pan=in]').click();
  const box = (await compare.locator('.frame').first().boundingBox())!;
  await page.mouse.click(box.x + box.width * .4, box.y + box.height * .5);
  await expect(compare.locator('img').last()).toHaveAttribute('style', /translate\((9\.\d+|10(\.\d+)?)%.*scale\(1\.5\)/);
});

test('moving surfaces can be paused', async ({ page }) => {
  await page.goto('/');
  for (const name of ['topo-contours', 'dither-surface', 'flocking-swarms']) {
    const button = page.locator(`main casoon-${name} [data-action=toggle]`).first();
    await button.click();
    await expect(button).toHaveText('Play');
  }
});

test('line numbers stay level with the code when the page pads pre', async ({ page }) => {
  await page.goto('/');
  await page.addStyleTag({ content: 'pre { padding: 18px; } pre code { padding: 4px; }' });
  const tops = await page.locator('.code-scroll:visible:has(.line):has(.code-gutter)').first().evaluate(el =>
    ['.code-gutter span', '.line'].map(s => el.querySelector(s)!.getBoundingClientRect().top));
  expect(Math.abs(tops[0]! - tops[1]!)).toBeLessThan(3);
});

test('drawn surfaces follow the colour scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto('/');
  const topo = page.locator('main casoon-topo-contours').first();
  await topo.scrollIntoViewIfNeeded();
  // On dark pages the plain lines are light grey: no channel stays below the middle.
  await expect.poll(() => topo.locator('canvas').evaluate((c: HTMLCanvasElement) => {
    const { data } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
    let light = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i + 3]! > 20 && Math.min(data[i]!, data[i + 1]!, data[i + 2]!) > 128) light++;
    return light;
  })).toBeGreaterThan(100);
});
