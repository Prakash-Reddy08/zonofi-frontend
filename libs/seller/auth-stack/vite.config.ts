/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import * as path from 'path';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import commonjs from 'vite-plugin-commonjs';
import svgr from '@svgr/rollup';
export default defineConfig({
  cacheDir: '../../../node_modules/.vite/seller-auth-stack',

  plugins: [
    svgr({
      svgo: true,
      svgoConfig: {
        multipass: true,
      },
    }),
    react({
      babel: {
        babelrc: false,
        configFile: false,
        plugins: [],
        presets: [['@babel/preset-react', { runtime: 'automatic' }]],
      },
    }),
    commonjs(),
    nxViteTsPaths(),
    dts({
      entryRoot: 'src',
      tsConfigFilePath: path.join(__dirname, 'tsconfig.lib.json'),
      skipDiagnostics: true,
      compilerOptions: {
        skipLibCheck: true,
      },
    }),
  ],

  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [ nxViteTsPaths() ],
  // },

  // Configuration for building your library.
  // See: https://vitejs.dev/guide/build.html#library-mode
  build: {
    target: 'esnext', // Modern JS for faster builds
    minify: 'esbuild', // Faster than terser
    reportCompressedSize: false, // Skip size calculations
    cssCodeSplit: false, // Avoid extra CSS processing
    emptyOutDir: true, // Preserve output directory
    lib: {
      // Could also be a dictionary or array of multiple entry points.
      entry: 'src/index.ts',
      name: 'seller-auth-stack',
      fileName: 'index',
      // Change this to the formats you want to support.
      // Don't forget to update your package.json as well.
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      // External packages that should not be bundled into your library.
      // external: ['react', 'react-dom', 'react/jsx-runtime'],
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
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
      output: {
        // Compact output for a slightly smaller bundle
        compact: true,
      },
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
  // Add esbuild for faster transpilation
  esbuild: {
    logOverride: { 'this-is-undefined-in-esm': 'silent' },
    tsconfigRaw: {
      compilerOptions: {
        target: 'esnext',
      },
    },
  },

  // Optimize for faster development too
  optimizeDeps: {
    include: ['react', 'react-dom'],
    esbuildOptions: {
      target: 'esnext',
    },
  },
});
