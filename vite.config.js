import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: { home: 'index.html', five: 'five/index.html', credits: 'five/credits.html' },
    },
  },
});
