import { test, expect, openApp, waitForRender } from './fixtures';

test('share link round-trips the whole graph', async ({ page, browser }) => {
  await openApp(page);
  // make a change so the doc is not the default
  await page.getByTestId('add-capsule').click();
  await page.getByRole('textbox', { name: 'Shape name' }).first().fill('My shared blob');
  await page.getByRole('textbox', { name: 'Shape name' }).first().press('Enter');
  const original = await page.evaluate(() => window.sdfForge.getDoc());
  await page.getByTestId('open-share').click();
  await expect(page.getByTestId('share-url')).toHaveValue(/#g=[\w-]+$/);
  const url = await page.getByTestId('share-url').inputValue();
  expect(url).toContain('/sdf-forge/');
  // open the link in a fresh browser context (no shared storage)
  const ctx = await browser.newContext();
  const p2 = await ctx.newPage();
  await p2.goto(url);
  await waitForRender(p2);
  const opened = await p2.evaluate(() => window.sdfForge.getDoc());
  expect(opened.title).toBe('My shared blob');
  expect(opened.nodes.length).toBe(original.nodes.length);
  const types = (d: typeof original) => d.nodes.map((n) => n.type).sort();
  expect(types(opened)).toEqual(types(original));
  const cap = (d: typeof original) => d.nodes.find((n) => n.type === 'capsule')!.params.position;
  expect(cap(opened)).toEqual(cap(original));
  // the hash is cleared so a reload keeps later edits
  expect(p2.url()).not.toContain('#g=');
  await ctx.close();
});

test('a damaged link shows a friendly error and still loads the app', async ({ page }) => {
  await openApp(page, { hash: 'g=not-a-real-link' });
  await expect(page.getByText(/damaged or incomplete/)).toBeVisible();
});

test('example deep links open the example', async ({ page }) => {
  await openApp(page, { hash: 'example=twisted-vase' });
  expect((await page.evaluate(() => window.sdfForge.state())).title).toBe('Twisted vase');
});

test('opening a shared link keeps your own saved shape one Undo away', async ({ page, browser }) => {
  // Make a link to share (any example).
  await openApp(page, { hash: 'example=twisted-vase' });
  await page.getByTestId('open-share').click();
  await expect(page.getByTestId('share-url')).toHaveValue(/#g=[\w-]+$/);
  const url = await page.getByTestId('share-url').inputValue();

  // A visitor with their own autosaved work opens it in a fresh tab.
  const ctx = await browser.newContext();
  const p2 = await ctx.newPage();
  await openApp(p2);
  await p2.getByTestId('add-capsule').click();
  await p2.getByRole('textbox', { name: 'Shape name' }).first().fill('My own work');
  await p2.getByRole('textbox', { name: 'Shape name' }).first().press('Enter');
  await expect
    .poll(() => p2.evaluate(() => JSON.parse(localStorage.getItem('sdf-forge:doc') ?? '{}').title))
    .toBe('My own work');
  const p3 = await ctx.newPage();
  await p3.goto(url);
  // The note shows for 6 s, which can end before the first frame renders on a software GPU.
  await expect(p3.getByText(/Ctrl\+Z goes back to your own shape/)).toBeVisible({ timeout: 60_000 });
  await waitForRender(p3);
  expect((await p3.evaluate(() => window.sdfForge.state())).title).toBe('Twisted vase');
  // A copy is kept even after the autosave writes the shared shape.
  await expect
    .poll(() => p3.evaluate(() => JSON.parse(localStorage.getItem('sdf-forge:doc') ?? '{}').title))
    .toBe('Twisted vase');
  expect(
    await p3.evaluate(() => JSON.parse(localStorage.getItem('sdf-forge:doc-before-link') ?? '{}').title),
  ).toBe('My own work');
  // Undo brings it back.
  await p3.locator('body').click({ position: { x: 5, y: 5 } });
  await p3.keyboard.press('Control+z');
  await expect.poll(() => p3.evaluate(() => window.sdfForge.state().title)).toBe('My own work');
  await ctx.close();
});
