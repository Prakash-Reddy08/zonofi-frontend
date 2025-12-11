import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';
import compression from 'vite-plugin-compression';
import path from 'path';
import { analyzer } from 'vite-bundle-analyzer';
import { createViteConfig } from '../../tools/vite/vite.common';
import { replaceCodePlugin } from 'vite-plugin-replace';

const VitePWAPluginOptions: Partial<VitePWAOptions> = {
  strategies: 'injectManifest',
  srcDir: 'src/sw',
  filename: 'fo-sw.js',
  registerType: 'autoUpdate',
  scope: '/',
  injectManifest: {
    swSrc: 'src/sw/fo-sw.js',
    globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
    globIgnores: ['**/*.br', '**/*.gz', 'app-version.json'],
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
    replaceCodePlugin({
      replacements: [
        { from: '$NX_APP_ENV$', to: process.env.NX_APP_ENV },
        { from: '$NX_APP_VERSION_URL$', to: process.env.NX_APP_VERSION_URL },
      ],
    }),
    ViteImageOptimizer({
      png: { quality: 80 },
      jpeg: { quality: 80 },
      webp: { quality: 80 },
      svg: { multipass: true },
    }),
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
    }),
    compression({
      algorithm: 'gzip',
      ext: '.gz',
    }),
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
  define: {
    _NX_APP_ENV_: JSON.stringify(process.env.NX_APP_ENV),
    _NX_APP_VERSION_URL_: JSON.stringify(process.env.NX_APP_VERSION_URL),
  },
});
