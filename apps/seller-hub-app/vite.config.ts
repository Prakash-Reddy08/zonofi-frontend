import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
import svgr from 'vite-plugin-svgr';

export const manifestForPlugIn = {
  registerType: 'autoUpdate',
  includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
  manifest: {
    name: 'Zotok Seller Hub',
    short_name: 'Zotok Seller Hub',
    description: '',
    icons: [
      {
        src: '/seller/icons/icon-48x48.png',
        sizes: '48x48',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-72x72.png',
        sizes: '72x72',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-128x128.png',
        sizes: '128x128',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-144x144.png',
        sizes: '144x144',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-152x152.png',
        sizes: '152x152',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-256x256.png',
        sizes: '256x256',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-384x384.png',
        sizes: '384x384',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/seller/icons/icon-1024x1024.png',
        sizes: '1024x1024',
        type: 'image/png',
      },
    ],
    theme_color: '#589981',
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
