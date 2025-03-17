import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import path from 'path';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from '@svgr/rollup'; // Import the plugin
import commonjs from 'vite-plugin-commonjs';
import fs from 'fs/promises';

export default defineConfig({
  root: path.resolve(__dirname, 'src'),
  cacheDir: path.resolve(__dirname, '../../node_modules/.vite/apps/org'),
  plugins: [
    svgr(),
    react({
      babel: {
        presets: ['module:metro-react-native-babel-preset'],
        plugins: ['react-native-reanimated/plugin'],
      },
      //   include: ['**/*.jsx', '**/*.tsx', '**/*.js'],
    }),
    commonjs(),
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
    nxViteTsPaths(),
  ],
  build: {
    target: 'esnext',
    outDir: '../../dist/apps/seller-web-app',
    emptyOutDir: true,
    reportCompressedSize: true,
    commonjsOptions: {
      transformMixedEsModules: true,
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
        /^react-native(\/.*)?$/, // Allow all react-native modules
        /^react-native-web(\/.*)?$/,
        /^react-native-svg(\/.*)?$/,
        /^react-native/,
        /^@react-native-community/,
      ],
    },
  },
  resolve: {
    alias: {
      '^react-native$': 'react-native-web',
      'react-native': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
      'react-native-maps': 'react-native-web-maps',
      'victory-native': 'victory',
    },
    extensions: ['.web.js', '.ts', '.tsx', '.js', '.jsx'],
    mainFields: ['module', 'main', 'browser'],
  },
  optimizeDeps: {
    include: ['lodash', 'lodash-es'], // Add other dependencies that might be causing issues
    exclude: [
      'react-native-svg',
      'react-native-vector-icons',
      'react-native-reanimated',
      'react-native-keyboard-aware-scroll-view',
      'react-native-animatable',
      'react-native-vector-icons',
      'react-native-shimmer-placeholder',
      'react-native-floating-action',
      'react-native-parsed-text',
      'react-native-countdown-component',
      'react-native-confirmation-code-field',
      'react-native-blob-util',
      'react-native-lightbox-v2',
      'react-native-easy-icon',
      'react-native-gesture-handler',
      'react-native-safe-area-context',
      'react-native-screens',
    ],
    esbuildOptions: {
      jsxFactory: 'React.createElement',
      jsxFragment: 'React.Fragment',
      preserveSymlinks: true,
      define: {
        global: 'window',
      },
      loader: { '.js': 'jsx' },
    },
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    // loader: "tsx",
    // include: /src\/.*\.[tj]sx?$/,
    exclude: [],
  },
  define: {
    __DEV__: process.env.NODE_ENV !== 'production',
  },
  server: {
    port: 4200,
    watch: {
      ignored: ['node_modules'],
    },
    host: 'localhost',
  },
  preview: {
    port: 4300,
    host: 'localhost',
  },
});
