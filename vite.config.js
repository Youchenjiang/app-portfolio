// ViteJS configuration for Youchen portfolio SPA
// Docs: https://vitejs.dev/config/
import { defineConfig } from 'vite';
import reactPlugin from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [reactPlugin()],
  // This repository is the GitHub Pages user site, so it is served from the root
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
