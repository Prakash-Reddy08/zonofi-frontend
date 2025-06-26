/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { federation } from '@module-federation/vite';

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/vite-app-sub-1',
  server: {
    port: 4201,
    host: 'localhost',
    hmr: {
      port: 4201,
      clientPort: 4201,
    },
    watch: {
      usePolling: true,
    },
  },
  preview: {
    port: 4301,
    host: 'localhost',
  },
  plugins: [
    react(),
    federation({
      dev: true,
      name: 'vite-app-sub-1',
      filename: 'remoteEntry.js',
      exposes: {
        './App': __dirname + '/src/remote-entry.ts',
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
