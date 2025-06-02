import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// import { federation } from '@originjs/vite-plugin-federation';
// import { resolve } from 'path';
// import packageJson from '../../package.json';

// const moduleFederationConfig = require('./module-federation.config');

export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';
  
  return {
    plugins: [
      react({
        babel: {
          presets: [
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
            ...(isProduction ? [['transform-remove-console']] : []),
            [
              'babel-plugin-import',
              {
                libraryName: '@mui/material',
                libraryDirectory: '',
                camel2DashComponentName: false,
              },
              'core',
            ],
          ],
        },
      }),
      // federation({
      //   name: moduleFederationConfig.name,
      //   filename: moduleFederationConfig.filename || 'remoteEntry.js',
      //   exposes: moduleFederationConfig.exposes || {},
      //   shared: moduleFederationConfig.shared || {},
      //   remotes: moduleFederationConfig.remotes || {},
      // }),
    ],
    
    resolve: {
      alias: {
        'react-native$': 'react-native-web',
        'react-native-linear-gradient': 'react-native-web-linear-gradient',
        'react-native-localization': 'react-localization',
        'react-native-maps': 'react-native-web-maps',
        'victory-native': 'victory',
      },
      extensions: ['.web.js', '.ts', '.tsx', '.js', '.jsx', '.json'],
      mainFields: ['browser', 'module', 'main'],
    },
    
    define: {
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      __DEV__: process.env.NODE_ENV !== 'production',
      // 'process.env.VERSION': JSON.stringify(packageJson.version),
      global: 'globalThis',
    },
    
    optimizeDeps: {
      include: [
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
        'hoist-non-react-statics',
      ],
      exclude: ['moment/locale'],
    },
    
    build: {
      target: 'esnext',
      minify: isProduction ? 'terser' : false,
      terserOptions: isProduction ? {
        compress: {
          drop_console: true,
        },
      } : undefined,
      rollupOptions: {
        external: [],
        output: {
          format: 'es',
          entryFileNames: '[name]-[hash].js',
          chunkFileNames: '[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]',
        },
        plugins: [
          // Ignore moment locales like the webpack IgnorePlugin
          {
            name: 'ignore-moment-locales',
            resolveId(id) {
              if (id.includes('moment') && id.includes('locale')) {
                return false;
              }
            },
          },
        ],
      },
      commonjsOptions: {
        include: [
          /react-native-keyboard-aware-scroll-view/,
          /react-native-animatable/,
          /react-native-vector-icons/,
          /react-native-shimmer-placeholder/,
          /react-native-floating-action/,
          /react-native-parsed-text/,
          /react-native-countdown-component/,
          /react-native-confirmation-code-field/,
          /react-native-blob-util/,
          /react-native-lightbox-v2/,
          /react-native-easy-icon/,
          /hoist-non-react-statics/,
          /node_modules/,
        ],
        transformMixedEsModules: true,
      },
    },
    
    server: {
      port: 3000,
      host: true,
      fs: {
        allow: ['..'],
      },
    },
    
    preview: {
      port: 3000,
      host: true,
    },
    
    // Handle font files like the webpack file-loader
    assetsInclude: ['**/*.ttf', '**/*.otf'],
    
    css: {
      modules: {
        localsConvention: 'camelCase',
      },
    },
    
    // Worker configuration (replaces thread-loader functionality)
    worker: {
      format: 'es',
    },
  };
});