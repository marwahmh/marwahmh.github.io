import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// GitHub Pages: keep base: './' for project pages (https://user.github.io/repo-name/).
// If deploying to a user/org root site (https://user.github.io/), you can use base: '/'.
// For a custom domain, base: '/' also works.
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
