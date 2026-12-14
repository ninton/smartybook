import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

if (existsSync('.env')) {
  process.loadEnvFile();
}

// ローカル専用。事前に `docker compose up -d php-web` を実行しておく。
export default defineConfig({
  testDir: 'tests/VisualRegression',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  outputDir: 'test-results',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://localhost:${process.env.PHP_WEB_PORT ?? 3000}`,
    viewport: { width: 1280, height: 720 },
  },
  expect: {
    toHaveScreenshot: { animations: 'disabled', maxDiffPixelRatio: 0 },
  },
});
