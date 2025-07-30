import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
import svgr from 'vite-plugin-svgr';
import { readFileSync } from 'fs';

export const manifestForPlugIn: Partial<VitePWAOptions> = {
  registerType: 'autoUpdate',
  includeAssets: [
    'favicon.ico',
    'favicon-16x16.png',
    'favicon-32x32.png',
    'apple-touch-icon.png',
  ],
  manifest: {
    name: process.env['NX_SELLER_HUB_SHORTCUT'],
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
    start_url: '/seller/',
    scope: '/seller/',
    display: 'standalone',
    orientation: 'portrait',
  },
  devOptions: {
    enabled: false,
  },
  filename: 'seller-hub-service-worker.js',
  strategies: 'injectManifest',
  workbox: {
    maximumFileSizeToCacheInBytes: 10 * 1024 * 1024, // 5 MB
    globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
    globIgnores: ['**/node_modules/**/*'],
    cleanupOutdatedCaches: true,
    skipWaiting: true,
    clientsClaim: true,
  },
};

export default defineConfig({
  base: '/seller/',
  server: {
    host: '0.0.0.0',
    port: 4200,
    // https: {
    //   key: readFileSync(path.resolve(__dirname, './cert.key')),
    //   cert: readFileSync(path.resolve(__dirname, './cert.crt')),
    // },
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
      include: [
        '**/svg-kit/src/icons/**/*.svg',
        'libs/seller-hub/src/lib/assets/svgs/download.svg',
      ],
    }),
    nxViteTsPaths(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'seller-hub-service-worker.js',
      injectManifest: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
      },
      injectRegister: null,
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true,
        type: 'module', // if you need to test as ESM
      },
    }),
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
