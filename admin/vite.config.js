import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/admin/',
  envDir: '..',
  plugins: [react()],
  server: { port: 5174, proxy: { '/api': 'http://localhost:5000' } },
  build: { sourcemap: false, target: 'es2022' },
  test: { environment: 'jsdom', setupFiles: './src/test-setup.js', globals: true }
});
