import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./browser-tests',workers:1,timeout:120000,use:{baseURL:'http://127.0.0.1:4186',channel:process.env.PW_CHANNEL||'chrome'},webServer:[
 {command:'node --env-file=../../.env ../server/dist/index.js',env:{PORT:'4187'},url:'http://127.0.0.1:4187/api/v1/health',timeout:90000,reuseExistingServer:false},
 {command:process.env.SHINAURA_PREVIEW === '1' ? 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4186 --strictPort' : 'npm run dev -- --host 127.0.0.1 --port 4186 --strictPort',env:{SHINAURA_API_TARGET:'http://127.0.0.1:4187'},url:'http://127.0.0.1:4186',timeout:120000,reuseExistingServer:false}
]});
