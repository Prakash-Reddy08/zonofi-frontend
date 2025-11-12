import { defineConfig, splitVendorChunkPlugin } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
import svgr from 'vite-plugin-svgr';
import { analyzer } from 'vite-bundle-analyzer';

export const manifestForPlugIn: Partial<VitePWAOptions> = {
  registerType: 'autoUpdate',
  strategies: 'generateSW',
  srcDir: 'public',
  filename: 'sw.js',
  injectManifest: {
    swSrc: 'apps/fields-ops-app/public/sw.js',
    globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
    maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
  },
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
        src: '/seller/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/seller/icon-512x512.png',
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
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
  },
  devOptions: {
    enabled: true,
    type: 'module',
  },
};

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/demo-field-ops-app',
  base: '/',
  server: {
    host: '0.0.0.0',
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
    // VitePWA({
    //   registerType: 'autoUpdate',
    //   strategies: 'injectManifest',
    //   srcDir: 'public',
    //   filename: 'service-worker.js',
    //   injectManifest: {
    //     swSrc: 'apps/field-ops-app/public/service-worker.js',
    //     globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
    //     maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
    //   },
    //   devOptions: {
    //     enabled: true,
    //     type: 'module',
    //     navigateFallback: 'index.html',
    //   },
    //   manifest: false, // We're only using service worker for caching
    // }),
    // splitVendorChunkPlugin(),
    // analyzer({
    //   analyzerMode: 'json',
    // }),
  ],
  // build: {
  //   rollupOptions: {
  //     output: {
  //       manualChunks(id) {
  //         if (id.includes('node_modules')) {
  //           // extract package name dynamically from path
  //           const parts = id.split('node_modules/')[1].split('/');
  //           const pkgName = parts[0].startsWith('@')
  //             ? parts.slice(0, 2).join('/')
  //             : parts[0];
  //           return `vendor-${pkgName.replace('@', '').replace('/', '-')}`;
  //         }
  //       },
  //     },
  //   },
  // },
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
