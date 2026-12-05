import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './browser-tests', workers: 1, timeout: 120000,
  use: {baseURL: 'http://127.0.0.1:4186', channel: process.env.PW_CHANNEL || 'chrome'},
  webServer: {command: 'npm run dev -- --host 127.0.0.1 --port 4186 --strictPort', url:'http://127.0.0.1:4186', timeout: 120000, reuseExistingServer:false},
});
