import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const frontendRoot = import.meta.dirname;

export default defineConfig({
  root: frontendRoot,
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(frontendRoot, 'index.html'),
        login: resolve(frontendRoot, 'login.html'),
        signup: resolve(frontendRoot, 'signup.html'),
      },
    },
  },
});
