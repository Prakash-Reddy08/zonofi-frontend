import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
import svgr from 'vite-plugin-svgr';
import { readFileSync } from 'fs';

export const manifestForPlugIn = {
  registerType: 'autoUpdate',
  includeAssets: [
    'favicon.ico',
    'favicon-16x16.png',
    'favicon-32x32.png',
    'apple-touch-icon.png',
  ],
  manifest: {
    name: 'Zotok Seller Hub',
    short_name: 'Zotok Seller Hub',
    description: 'Seller Hub PWA App',
    icons: [
      {
        src: '/seller/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/seller/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/seller/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
    theme_color: '#ffffff',
    background_color: '#ffffff',
    display: 'standalone',
    scope: '/',
    start_url: '/',
    orientation: 'portrait',
  },
  devOptions: {
    enabled: true,
  },
  workbox: {
    maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MB
  },
};

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/seller-hub',
  base: '/seller/',
  server: {
    host: true,
    port: 4200,
    https: {
      key: readFileSync(path.resolve(__dirname, './cert.key')),
      cert: readFileSync(path.resolve(__dirname, './cert.crt')),
    },
    fs: {
      allow: [
        path.resolve(__dirname, '../../libs'),
        path.resolve(__dirname, '../../node_modules'),
      ],
    },
  },
  plugins: [
    react(),
    svgr({
      svgrOptions: { exportType: 'named' },
      include: ['**/svg-kit/src/icons/**/*.svg'],
    }),
    nxViteTsPaths(),
    VitePWA(manifestForPlugIn as Partial<VitePWAOptions>),
  ],
  resolve: {
    alias: [{ find: /^react-native$/, replacement: 'react-native-web' }],
  },
  define: {
    'import.meta.vitest': undefined,
    'process.env': JSON.stringify(
      Object.fromEntries(
        Object.entries(process.env).filter(([key]) => key.startsWith('NX_'))
      )
    ),
    __DEV__: process.env.NODE_ENV !== 'production',
  },
  optimizeDeps: {
    include: ['survey-creator-core', 'survey-core'],
  },
});
