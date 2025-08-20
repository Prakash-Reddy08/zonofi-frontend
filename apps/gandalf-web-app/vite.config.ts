/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from 'vite-plugin-svgr';
import { federation } from '@module-federation/vite';

export default defineConfig({
  cacheDir: '../../node_modules/.vite/gandalf',

  server: {
    port: 4201,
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
    federation({
      name: 'gandalf-web-app',
      remotes: {
        'chat-simulator-app': 'http://localhost:4205/remoteEntry.js',
      },
      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
      },
    }),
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
    ],
  },

  optimizeDeps: {
    force: true,
    include: [
      'use-sync-external-store',
      'use-sync-external-store/shim',
      'react-redux',
      'use-sync-external-store/with-selector',
      'hoist-non-react-statics',
    ],
    exclude: ['react-native'],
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

  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
    rollupOptions: {
      external: [],
    },
  },
});
