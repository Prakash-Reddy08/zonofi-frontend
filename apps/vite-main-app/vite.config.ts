/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { federation } from '@module-federation/vite';

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/vite-main-app',
  server: {
    port: 4200,
    host: 'localhost',
    hmr: true,
    watch: {
      usePolling: true,
    },
  },
  preview: {
    port: 4300,
    host: 'localhost',
  },
  plugins: [
    react(),
    federation({
      dev: true,
      name: 'vite-main-app',
      remotes: {
        'vite-app-sub-1': {
          type: 'module',
          name: 'vite-app-sub-1',
          entry: 'http://localhost:4201/remoteEntry.js',
        },
      },
    }),
    nxViteTsPaths(),
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
