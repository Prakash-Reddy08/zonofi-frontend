/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { federation } from '@module-federation/vite';
import path from 'path';

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/vite-app-sub-1',
  server: {
    port: 4204,
    host: 'localhost',
    hmr: {
      port: 4204,
      clientPort: 4204,
    },
    watch: {
      usePolling: true,
    },
  },
  preview: {
    port: 4204,
    host: 'localhost',
  },
  plugins: [
    react(),
    federation({
      dev: true,
      name: 'support-web-app',
      filename: 'remoteEntry.js',
      exposes: {
        './Module': __dirname + '/src/remote-entry.ts',
      },
    }),
    nxViteTsPaths(),
  ],
  resolve: {
    alias: {
      'react-native': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-svg': 'react-native-svg-web',
    },
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.[jt]sx?$/,
    exclude: [],
  },
  optimizeDeps: {
    include: ['react-native-web'],
    exclude: ['react-native-blob-util', 'react-native-svg'],
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
