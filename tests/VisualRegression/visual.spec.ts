import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { parse } from 'yaml';

type Data = Record<string, string | string[]>;
type Request = { method?: 'GET' | 'POST'; path: string; data?: Data };
type Case = {
  id: string;
  title: string;
  mask?: string[];
} & (Request | { steps: Request[] });

const { cases } = parse(readFileSync(new URL('./urls.yaml', import.meta.url), 'utf8')) as { cases: Case[] };

// ブラウザ遷移のまま POST するため、goto のリクエストを書き換える。
async function visit(page: Page, { method = 'GET', path, data }: Request) {
  if (method === 'POST') {
    const body = new URLSearchParams();
    for (const [key, value] of Object.entries(data ?? {})) {
      for (const v of [value].flat()) body.append(key, v);
    }
    await page.route(
      (url) => url.pathname === path.split('?')[0],
      (route) =>
        route.continue({
          method: 'POST',
          postData: body.toString(),
          headers: {
            ...route.request().headers(),
            'content-type': 'application/x-www-form-urlencoded',
          },
        }),
      { times: 1 },
    );
  }
  await page.goto(path);
}

for (const c of cases) {
  test(c.id, async ({ page }) => {
    const steps = 'steps' in c ? c.steps : [c];
    for (const step of steps) await visit(page, step);

    await expect(page).toHaveScreenshot(`${c.id}.png`, {
      fullPage: true,
      mask: (c.mask ?? []).map((selector) => page.locator(selector)),
    });
  });
}
