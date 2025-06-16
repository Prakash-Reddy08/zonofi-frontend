/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from 'vite-plugin-svgr';
import path from 'path';

export default defineConfig({
  cacheDir: '../../node_modules/.vite/gandalf',

  server: {
    port: 4200,
    host: 'localhost',
  },

  preview: {
    port: 4300,
    host: 'localhost',
  },

  plugins: [
    svgr({
      svgrOptions: {
        exportType: 'default',
      },
    }),
    react(),
    nxViteTsPaths(),
  ],

  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [ nxViteTsPaths() ],
  // },
  resolve: {
    alias: [
      { find: /^react-native$/, replacement: 'react-native-web' },
      {
        find: 'react-native-linear-gradient',
        replacement: 'react-native-web-linear-gradient',
      },
      { find: 'react-native-localization', replacement: 'react-localization' },
      { find: 'react-native-maps', replacement: 'react-native-web-maps' },
      { find: 'victory-native', replacement: 'victory' },
      {
        find: 'react-native-blob-util',
        replacement: path.resolve(
          __dirname,
          'src/react-native-blob-util-mock.js'
        ),
      },
      { find: /^react-native\//, replacement: 'react-native-web' },
      {
        find: 'react-native-codegen',
        replacement: path.resolve(
          __dirname,
          'src/react-native-blob-util-mock.js'
        ),
      },
    ],
  },

  build: {
    rollupOptions: {
      external: (id) => {
        // Exclude all react-native related packages
        return (
          id.includes('react-native') &&
          !id.includes('react-native-web') &&
          !id.includes('react-native-web-linear-gradient') &&
          !id.includes('react-localization')
        );
      },
    },
  },

  optimizeDeps: {
    include: [
      'use-sync-external-store',
      'use-sync-external-store/shim',
      'react-redux',
      'use-sync-external-store/with-selector',
      'hoist-non-react-statics',
    ],
    exclude: [
      'react-native',
      'react-native-blob-util',
      'react-native-codegen',
      '@react-native',
      'react-native/',
    ],
  },

  define: {
    'import.meta.vitest': undefined,
    'process.env': JSON.stringify(
      Object.fromEntries(
        Object.entries(process.env).filter(([key]) => key.startsWith('NX_'))
      )
    ),
    __DEV__: process.env.NODE_ENV !== 'production',
    global: 'globalThis',
  },
});
