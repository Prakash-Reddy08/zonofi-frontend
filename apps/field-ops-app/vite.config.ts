import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
import { analyzer } from 'vite-bundle-analyzer';
import { createViteConfig } from '../../tools/vite/vite.common';

const VitePWAPluginOptions: Partial<VitePWAOptions> = {
  strategies: 'injectManifest',
  srcDir: 'src/sw',
  filename: 'fo-sw.js',
  registerType: 'autoUpdate',
  scope: '/',
  injectManifest: {
    swSrc: 'src/sw/fo-sw.js',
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
    name: process.env['NX_FIELD_OPS_SHORTCUT'] || 'Field Ops App',
    short_name: process.env['NX_FIELD_OPS_SHORTCUT'],
    description: 'Field Ops PWA App',
    icons: [
      {
        src: 'icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: 'icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: 'apple-touch-icon.png',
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
    enabled: false,
    type: 'module',
  },
};

export default createViteConfig({
  root: __dirname,
  appName: 'field-ops-app',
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
  svgrPlugin: {
    svgrOptions: { exportType: 'named' },
    include: ['**/svg-kit/src/icons/**/*.svg'],
  },
  plugins: [
    VitePWA(VitePWAPluginOptions),
    analyzer({
      analyzerMode: 'json',
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Replicate splitVendorChunkPlugin behavior
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
  },
  optimizeDeps: {
    include: ['survey-creator-core', 'survey-core'],
  },
});
