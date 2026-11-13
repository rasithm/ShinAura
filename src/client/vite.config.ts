import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// envDir points at the repo root so the client reads VITE_* keys from the single root .env
export default defineConfig({
  plugins: [react()],
  envDir: '../..',
  server: { port: 5173 },
});
