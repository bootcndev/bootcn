/**
 * Registry 0.47, emails: each email file is a whole document that a mail
 * client opens on its own, with no Bootstrap and no JavaScript.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const here = dirname(fileURLToPath(import.meta.url));
const blocks = resolve(here, '../../packages/registry/blocks');
const emails = readdirSync(blocks)
  .filter((name) =>
    (
      JSON.parse(readFileSync(resolve(blocks, name, 'manifest.json'), 'utf8')) as {
        categories?: string[];
      }
    ).categories?.includes('email'),
  )
  .sort();

test('there are emails', () => {
  expect(emails.length).toBeGreaterThanOrEqual(6);
});

for (const name of emails) {
  test.describe(name, () => {
    const url = `/packages/registry/blocks/${name}/${name}.html`;

    test('stands alone: no stylesheet or script, a subject, absolute links', async ({ page }) => {
      await page.goto(url);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page).toHaveTitle(/\S/);
      await expect(page.locator('link[rel="stylesheet"], script')).toHaveCount(0);
      await expect(page.locator('meta[name="color-scheme"]')).toHaveAttribute(
        'content',
        'light dark',
      );
      const hrefs = await page
        .locator('a')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
      expect(hrefs.length).toBeGreaterThan(0);
      for (const href of hrefs) expect(href).toMatch(/^https:\/\//);
      // Layout tables are hidden from screen readers; data tables have headers.
      const layout = await page.locator('table').evaluateAll((tables) =>
        tables.map((table) => ({
          role: table.getAttribute('role'),
          headers: table.querySelectorAll('th').length,
        })),
      );
      for (const table of layout)
        expect(table.role === 'presentation' || table.headers > 0).toBe(true);
      await expect(page.getByRole('link', { name: 'Unsubscribe' })).toBeVisible();
    });

    test('fits a phone and has no axe violations, light and dark', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      for (const colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme });
        await page.goto(url);
        const width = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(width, colorScheme).toBeLessThanOrEqual(375);
        // The mail client shows the email inside its own page and landmarks.
        const results = await new AxeBuilder({ page })
          .disableRules(['landmark-one-main', 'region'])
          .analyze();
        expect(
          results.violations.map((v) => `${v.id}: ${v.help}`),
          colorScheme,
        ).toEqual([]);
      }
      // Dark mode reaches the card in clients that support it.
      const card = page.locator('.bootcn-email__card');
      await expect(card).toHaveCSS('background-color', 'rgb(24, 24, 27)');
    });
  });
}
