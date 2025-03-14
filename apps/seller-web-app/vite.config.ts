import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import path from 'path';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from '@svgr/rollup'; // Import the plugin

export default defineConfig({
  root: path.resolve(__dirname, 'src'),
  plugins: [
    svgr(),
    react({
      include: '**/*.{js,jsx,ts,tsx}',
      babel: {
        plugins: [
          ['@babel/plugin-proposal-private-methods', { loose: true }],
          [
            '@babel/plugin-proposal-private-property-in-object',
            { loose: true },
          ],
          ['@babel/plugin-proposal-class-properties', { loose: true }],
          ['@babel/plugin-transform-react-jsx', { loose: true }],
          ['@babel/plugin-proposal-export-default-from', { loose: true }],
          ['@babel/plugin-transform-private-methods', { loose: false }],
        ],
      },
    }),
    nxViteTsPaths(),
    federation({
      name: 'seller-web-app',
      remotes: {
        // 'commerce-web-app': 'http://localhost:4201/assets/remoteEntry.js',
        // 'comms-web-app': 'http://localhost:4202/assets/remoteEntry.js',
        // 'super-admin-web-wpp': 'http://localhost:4203/assets/remoteEntry.js',
        // 'support-web-app': 'http://localhost:4204/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    outDir: path.resolve(__dirname, 'dist'), // Output directory
    emptyOutDir: true,
    commonjsOptions: {
      transformMixedEsModules: true, // Ensures React Native modules are properly transformed
      //   include: [/node_modules/],
    },
    rollupOptions: {
      external: [
        'react-native-paper',
        'react-native-otp-input',
        'react-native-countdown-component',
        'react-native-confirmation-code-field',
        'react-native-shimmer-placeholder',
        'react-native-pg-react-native-sdk',
        'react-native-keyboard-aware-scroll-view',
        'react-native-animatable',
        'react-native-vector-icons',
        'react-native-floating-action',
        'react-native-parsed-text',
        'react-native-blob-util',
        'react-native-lightbox-v2',
        'react-native-easy-icon',
        'react-native-vector-icons',
        /node_modules\/react-native-reanimated/,
        /node_modules\/react-native-svg/,
        /node_modules\/react-native-vector-icons/,
        /@react-native-community\/.*/, // Use a regex to exclude all modules under @react-native-community
        /node_modules\/react-native\/.*/,
      ],
    },
  },
  resolve: {
    alias: {
      'react-native': 'react-native-web',
      'react-native$': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
      'react-native-maps': 'react-native-web-maps',
      'victory-native': 'victory',
      '@': path.resolve(__dirname, '../../'),
      //   ...Object.fromEntries(
      //     Object.entries({
      //       '@zonofi/chats-common': 'libs/chats/common/src',
      //       '@zonofi/seller-design-system': 'libs/seller/design-system/src',
      //       '@zonofi/common': 'libs/common/src',
      //       '@zonofi/shared': 'libs/shared/src',
      //       '@zonofi/seller-rtk-store': 'libs/seller/rtk-store/src',
      //       '@zonofi/seller-utilities': 'libs/seller/utilities/src',
      //       '@zonofi/seller-cart-stack': 'libs/seller/cart-stack/src',
      //       '@zonofi/seller-onboarding-stack': 'libs/seller/onboarding-stack/src',
      //       '@zonofi/seller-erp-stack': 'libs/seller/erp-stack/src',
      //       '@zonofi/seller-components': 'libs/seller/components/src',
      //       '@zonofi/chats-web': 'libs/chats/web/src',
      //       '@zonofi/chats-native': 'libs/chats/mobile/src',

      //     }).map(([key, value]) => [
      //       key,
      //       path.resolve(__dirname, `../../${value}`),
      //     ])
      //   ),
    },
    extensions: ['.web.js', '.ts', '.tsx', '.js', '.jsx'],
  },
  define: {
    __DEV__: process.env.NODE_ENV !== 'production',
  },
  server: {
    port: 4200,
    watch: {
      ignored: ['node_modules'],
    },
  },
});
