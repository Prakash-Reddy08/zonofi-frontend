/// <reference types='vitest' />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from 'vite-plugin-svgr';
import federation from '@originjs/vite-plugin-federation';

function stripVQueryForDeps(): Plugin {
  return {
    name: 'strip-v-query-for-deps',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        // only touch the Vite prebundle path
        if (req.url?.startsWith('/node_modules/.vite/deps/')) {
          const i = req.url.indexOf('?v=');
          if (i !== -1) req.url = req.url.slice(0, i); // drop ?v=...
        }
        next();
      });
    },
  };
}

export default defineConfig({
  // cacheDir: '../../node_modules/.vite/gandalf',

  server: {
    port: 4201,
    host: 'localhost',
    cors: true,
  },

  preview: {
    port: 4300,
    host: 'localhost',
  },

  plugins: [
    stripVQueryForDeps(),
    svgr({
      svgrOptions: {
        exportType: 'default',
      },
    }),
    react(),
    nxViteTsPaths(),
    federation({
      name: 'gandalf',
      remotes: {
        'chat-simulator-app': 'http://localhost:4206/assets/remoteEntry.js',
      },
      shared: {
        react: { shareScope: 'default' },
        'react-dom': { shareScope: 'default', requiredVersion: false },
        'react-redux': { shareScope: 'default', requiredVersion: false },
        '@reduxjs/toolkit': { shareScope: 'default', requiredVersion: false },
      },
      // shared: {
      //   'react': { singleton: true, requiredVersion: false },
      //   'react-dom': { singleton: true, requiredVersion: false },
      //   'react-redux': { singleton: true, requiredVersion: false },
      //   '@reduxjs/toolkit': { singleton: true, requiredVersion: false },
      // },
    }),
  ],

  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [ nxViteTsPaths() ],
  // },
  resolve: {
    dedupe: ['react', 'react-dom', 'react-redux', '@reduxjs/toolkit'],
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
      'react',
      'react-dom',
      'react/jsx-runtime',
      '@reduxjs/toolkit',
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
    sourcemap: true,
    rollupOptions: {
      external: [],
    },
  },
});
