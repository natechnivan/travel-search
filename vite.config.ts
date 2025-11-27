// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['react-window', 'react-window-infinite-loader'],
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/],
    },
  },
});
