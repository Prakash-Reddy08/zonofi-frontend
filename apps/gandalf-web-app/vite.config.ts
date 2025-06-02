/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import commonjsExternals from 'vite-plugin-commonjs-externals';
import svgr from 'vite-plugin-svgr';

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
    commonjsExternals({
      externals: ['use-sync-external-store/with-selector'],
      namedExports: {
        'react-is': ['isValidElementType', 'isContextConsumer']
      }
    }),
  ],

  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [ nxViteTsPaths() ],
  // },
  resolve: {
    alias: [
      { find: /^react-native$/, replacement: 'react-native-web' },
      { find: 'react-native-linear-gradient', replacement: 'react-native-web-linear-gradient' },
      { find: 'react-native-localization', replacement: 'react-localization' },
      { find: 'react-native-maps', replacement: 'react-native-web-maps' },
      { find: 'victory-native', replacement: 'victory' },

    ],
  },

  optimizeDeps: {
    include: ['use-sync-external-store', 'use-sync-external-store/shim', 'react-redux',
      'use-sync-external-store/with-selector', 'hoist-non-react-statics'
    ],
    exclude: ['react-native', 'node_modules'],
  },

  build: {
    commonjsOptions: {
      exclude: [
        /node_modules/,
      ],

      include: [/hoist-non-react-statics/]
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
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
});
