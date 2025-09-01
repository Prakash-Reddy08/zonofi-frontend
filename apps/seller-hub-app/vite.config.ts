import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
import svgr from 'vite-plugin-svgr';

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
    short_name: process.env['NX_SELLER_HUB_SHORTCUT'],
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
    enabled: true,
  },
  // strategies: 'injectManifest',
  workbox: {
    maximumFileSizeToCacheInBytes: 10 * 1024 * 1024, // 5 MB
    cleanupOutdatedCaches: true,
    clientsClaim: true,
    skipWaiting: true,
    runtimeCaching: [
      {
        urlPattern: /^.*index\.html$/, // Always fetch fresh HTML
        handler: 'NetworkFirst', // 🔑 ensures network wins if online
        options: {
          cacheName: 'html-cache',
        },
      },
    ],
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
    VitePWA({
      ...manifestForPlugIn,
      // srcDir: '.',
      // // filename: 'custom-sw.js',
      // injectManifest: {
      //   globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
      //   maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
      // },
      // injectRegister: false,
      // devOptions: {
      //   enabled: false,
      //   type: 'module',
      // },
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
