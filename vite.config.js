import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        branches: resolve(import.meta.dirname, 'branches.html'),
        menu: resolve(import.meta.dirname, 'menu.html'),
        catering: resolve(import.meta.dirname, 'catering.html'),
      },
    },
  },
});
