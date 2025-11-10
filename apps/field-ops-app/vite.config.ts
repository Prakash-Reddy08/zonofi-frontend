import { VitePWA, VitePWAOptions } from 'vite-plugin-pwa';
import path from 'path';
// import { analyzer } from 'vite-bundle-analyzer';
import { createViteConfig } from '../../tools/vite/vite.common';

export const manifestForPlugIn: Partial<VitePWAOptions> = {
  registerType: 'autoUpdate',
  strategies: 'generateSW',
  srcDir: 'public',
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
      { src: '/seller/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/seller/icon-512x512.png', sizes: '512x512', type: 'image/png' },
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

export default createViteConfig({
  root: __dirname,
  appName: 'fields-ops-app',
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
    VitePWA({
      ...manifestForPlugIn,
    }),
    // analyzer({
    //   analyzerMode: 'json',
    // }),
  ],

  svgrPlugin: {
    svgrOptions: { exportType: 'named' },
    include: ['**/svg-kit/src/icons/**/*.svg'],
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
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

  resolve: {
    alias: [{ find: /^react-native$/, replacement: 'react-native-web' }],
  },

  optimizeDeps: {
    include: ['survey-creator-core', 'survey-core'],
  },
});
