import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import path from 'path';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from '@svgr/rollup'; // Import the plugin

export default defineConfig({
  root: path.resolve(__dirname, 'src'),
  cacheDir: path.resolve(__dirname, '../../node_modules/.vite/apps/org'),
  plugins: [
    svgr(),
    react(),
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
      '/react-native-web/Libraries/Renderer/shims/ReactNative':
        'path/to/mock/ReactNative.js',
      '/react-native-web/Libraries/Renderer/shims/ReactFabric':
        'path/to/mock/ReactFabric.js',
    },
    extensions: ['.web.js', '.ts', '.tsx', '.js', '.jsx'],
    mainFields: ['module', 'main', 'browser'],
  },
  optimizeDeps: {
    include: ['lodash', 'lodash-es'], // Add other dependencies that might be causing issues
    esbuildOptions: {
      // This helps with preserving path resolution in dependencies
      preserveSymlinks: true,
    },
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
