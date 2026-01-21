import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
import { createViteConfig } from '../../tools/vite/vite.common';

export const manifestForPlugIn: Partial<VitePWAOptions> = {
  registerType: 'autoUpdate',
  strategies: 'injectManifest',
  srcDir: 'public',
  filename: 'sw.js',
  injectManifest: {
    swSrc: 'sw.js',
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
    start_url: '/seller/',
    scope: '/seller/',
    display: 'standalone',
    orientation: 'portrait',
  },
  devOptions: {
    enabled: false,
    type: 'module',
  },
  disable: process.env.NODE_ENV === 'development',
};

const config = createViteConfig({
  root: __dirname,
  appName: 'seller-hub',
  base: '/seller/',
  server: {
    host: '0.0.0.0',
    port: 4200,
    strictPort: true,
    fs: {
      allow: [
        path.resolve(__dirname, '../../libs'),
        path.resolve(__dirname, '../../node_modules'),
      ],
    },
    watch: {
      usePolling: true, // Sometimes needed for network access
    },
  },
  plugins: [
    VitePWA({
      ...manifestForPlugIn,
    }),
  ],
  svgrPlugin: {
    svgrOptions: {
      exportType: 'named',
    },
    include: ['**/svg-kit/src/icons/**/*.svg'],
  },
  optimizeDeps: {
    include: ['survey-creator-core', 'survey-core'],
  },
  build: {
    outDir: path.resolve(__dirname, '../../dist/apps/seller-hub-app/seller'),
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // extract package name dynamically from path
            const parts = id.split('node_modules/')[1].split('/');
            const pkgName = parts[0].startsWith('@')
              ? parts.slice(0, 2).join('/')
              : parts[0];
            return `vendor-${pkgName.replace('@', '').replace('/', '-')}`;
          }
        },
      },
    },
  },
});

export default config;
