import { expect, test } from '@playwright/test';

const articleTitle = 'PicoCTF 與 Web Security 解題筆記';

async function expectNoHorizontalOverflow(page) {
  const { viewportWidth, documentWidth } = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(documentWidth).toBeLessThanOrEqual(viewportWidth);
}

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1, name: '再修一個 bug 就睡' })).toBeVisible();
});

test('shows every project tile inside the viewport', async ({ page }) => {
  await expect(page.locator('.security-item')).toHaveCount(4);
  await expect(page.locator('.tile')).toHaveCount(4);
  await expectNoHorizontalOverflow(page);

  const tiles = await page.locator('.tile').evaluateAll((elements) => elements.map((tile) => {
    const box = tile.getBoundingClientRect();
    return { left: box.left, right: box.right, inside: tile.scrollWidth <= tile.clientWidth };
  }));
  const { width } = page.viewportSize();
  for (const tile of tiles) {
    expect(tile.left).toBeGreaterThanOrEqual(0);
    expect(tile.right).toBeLessThanOrEqual(width);
    expect(tile.inside).toBe(true);
  }
});

test('loads every project picture', async ({ page }) => {
  await page.waitForLoadState('load');
  const widths = await page.locator('.tile img').evaluateAll((images) => images.map((image) => image.naturalWidth));
  expect(widths).toHaveLength(4);
  expect(Math.min(...widths)).toBeGreaterThan(0);
});

test('opens an article from the keyboard and returns to the list', async ({ page }) => {
  const link = page.getByRole('link', { name: articleTitle });
  await link.focus();
  await expect(link).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(articleTitle);
  await expectNoHorizontalOverflow(page);

  await page.getByRole('link', { name: '所有文章' }).click();
  await expect(page.locator('#posts')).toBeInViewport();
});

test('centres the article in the viewport', async ({ page }) => {
  await page.getByRole('link', { name: articleTitle }).click();
  const article = await page.locator('.article').boundingBox();
  const rightGap = page.viewportSize().width - article.x - article.width;
  expect(Math.abs(article.x - rightGap)).toBeLessThanOrEqual(2);
});

test('opens an article directly from its own address', async ({ page }) => {
  await page.goto('./#/posts/line-ai-assistant-langchain');
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('用 LangChain 做一個 LINE AI 助手');
});

test('forwards the old site address and keeps the article', async ({ page }) => {
  await page.goto('./app-portfolio/#/posts/line-ai-assistant-langchain');
  await expect(page).toHaveURL(/^https?:\/\/[^/]+\/#\/posts\/line-ai-assistant-langchain$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('用 LangChain 做一個 LINE AI 助手');
});

test('keeps the page still for visitors who ask for reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  const scene = page.locator('.night-scene');
  const before = await scene.getAttribute('viewBox');
  await page.locator('#work').scrollIntoViewIfNeeded();
  await expect(page.locator('.tile').first()).toBeVisible();
  expect(await scene.getAttribute('viewBox')).toBe(before);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  const track = await page.locator('.hero-track').boundingBox();
  expect(track.height).toBeLessThanOrEqual(page.viewportSize().height * 1.2);
});

test('does not repaint the scene once scrolling has stopped', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.4));
  await page.waitForTimeout(1500);
  const { writes, endless } = await page.evaluate(async () => {
    const scene = document.querySelector('.night-scene');
    let count = 0;
    const observer = new MutationObserver((records) => { count += records.length; });
    observer.observe(scene, { attributes: true, subtree: true });
    await new Promise((resolve) => { setTimeout(resolve, 500); });
    observer.disconnect();
    const loops = scene.getAnimations({ subtree: true }).filter(({ effect }) => effect.getTiming().iterations === Infinity);
    return { writes: count, endless: loops.length };
  });
  expect(writes).toBe(0);
  if (page.viewportSize().width <= 700) {
    expect(endless).toBe(0);
    await expect(page.locator('.fireflies')).toBeHidden();
  }
});

test('lights a window under the pointer, but not on a phone', async ({ page }) => {
  await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.2));
  await page.waitForTimeout(1500);
  // The window below the lit one is on screen in every viewport.
  const dark = page.locator('.scene-window').nth(12);
  const box = await dark.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(400);
  const opacity = await dark.locator('.scene-light').evaluate((light) => Number(getComputedStyle(light).opacity));
  expect(opacity).toBe(page.viewportSize().width <= 700 ? 0 : 1);
});

test('section links work from an article', async ({ page }) => {
  await page.getByRole('link', { name: articleTitle }).click();
  await page.getByRole('link', { name: '資安', exact: true }).click();
  await expect(page.locator('#security')).toBeInViewport();
});

test('renders all user-facing copy without replacement characters', async ({ page }) => {
  await expect(page.locator('body')).not.toContainText('\uFFFD');
  await expect(page.locator('.site-footer')).toContainText('Youchen Jiang');
});
