import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  envDir: '..',
  plugins: [react(), tailwindcss()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:5000' } },
  build: {
    sourcemap: false,
    target: 'es2022',
    rollupOptions: { output: { manualChunks(id) {
      if (id.includes('node_modules/framer-motion')) return 'motion';
      if (id.includes('node_modules/react-hook-form') || id.includes('node_modules/zod') || id.includes('node_modules/@hookform')) return 'forms';
      if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react-vendor';
      if (id.includes('node_modules/lucide-react')) return 'icons';
    } } }
  },
  test: { environment: 'jsdom', setupFiles: './src/test-setup.js', globals: true }
});
