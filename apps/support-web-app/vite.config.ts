/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import babel from 'vite-plugin-babel';
import path from 'path';

export default defineConfig({
  cacheDir: '../../node_modules/.vite/support-web-app',

  server: {
    port: 4200,
    host: 'localhost',
  },

  preview: {
    port: 4300,
    host: 'localhost',
  },

  build: {
    outDir: path.resolve(__dirname, '../../dist/apps/support-web-app'),
    rollupOptions: {
      external: ['lodash'],
      input: {
        main: path.resolve(__dirname, 'src/main.ts'), // Specify the main entry point
        html: path.resolve(__dirname, 'src/index.html'), // Ensure index.html is included
      },
    },
  },

  plugins: [
    react(),
    nxViteTsPaths(),
    babel({
      babelConfig: {
        presets: [
          [
            '@nx/react/babel',
            {
              runtime: 'automatic',
              importSource: 'react',
              useBuiltIns: 'usage',
              decorators: {
                decoratorsBeforeExport: true,
                legacy: false,
              },
              loose: false,
            },
          ],
          [
            '@babel/preset-env',
            {
              useBuiltIns: 'entry',
              loose: true,
              shippedProposals: true,
              corejs: 3,
            },
          ],
          '@babel/preset-react',
          '@babel/preset-flow',
        ],
        plugins: [
          [
            'module-resolver',
            {
              alias: {
                '^react-native$': 'react-native-web',
                'react-native-linear-gradient': 'react-native-web-linear-gradient',
                'react-native-localization': 'react-localization',
                'react-native-maps': 'react-native-web-maps',
                'victory-native': 'victory',
              },
            },
          ],
          ['react-native-web'],
          ['@babel/plugin-proposal-private-methods', { loose: true }],
          ['@babel/plugin-proposal-private-property-in-object', { loose: true }],
          ['@babel/plugin-proposal-class-properties', { loose: true }],
          ['@babel/plugin-transform-react-jsx', { loose: true }],
          ['@babel/plugin-proposal-export-default-from', { loose: true }],
          ['@babel/plugin-transform-private-methods', { loose: false }],
        ],
      },
    }),
  ],

  resolve: {
    alias: {
      'react-native$': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
      'react-native-maps': 'react-native-web-maps',
      'victory-native': 'victory',
    },
    extensions: ['.web.js', '.ts', '.tsx'],
    mainFields: ['browser', 'module', 'main'], 
  },

  define: {
    __DEV__: process.env.NODE_ENV !== 'production',
  },

 
  // Uncomment this if you are using workers.
  // worker: {
  //   plugins: [ nxViteTsPaths() ],
  // },
});
