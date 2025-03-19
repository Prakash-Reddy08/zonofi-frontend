/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import * as path from 'path';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import commonjs from 'vite-plugin-commonjs';
import svgr from '@svgr/rollup';
export default defineConfig({
  cacheDir: '../../../node_modules/.vite/test-stack',

  plugins: [
    svgr(),
    react(),
    commonjs(),
    nxViteTsPaths(),
    dts({
      entryRoot: 'src',
      tsConfigFilePath: path.join(__dirname, 'tsconfig.lib.json'),
      skipDiagnostics: true,
    }),
  ],

  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [ nxViteTsPaths() ],
  // },

  // Configuration for building your library.
  // See: https://vitejs.dev/guide/build.html#library-mode
  build: {
    lib: {
      // Could also be a dictionary or array of multiple entry points.
      entry: 'src/index.ts',
      name: 'test-stack',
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
});

// /// <reference types='vitest' />
// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import { nxCopyAssetsPlugin } from '@nx/vite/plugins/nx-copy-assets.plugin';
// import { resolve } from 'path';
// import viteTsConfigPaths from 'vite-tsconfig-paths';
// import commonjs from 'vite-plugin-commonjs';
// import svgr from '@svgr/rollup';
// export default defineConfig(() => ({
//   root: __dirname,
//   cacheDir: '../../../node_modules/.vite/libs/seller/cart-stack',
//   plugins: [
//     svgr(),
//     react(),
//     commonjs(),
//     // babel(),
//     // nxViteTsPaths(),
//     viteTsConfigPaths({
//       root: '../../../',
//     }),
//     nxCopyAssetsPlugin(['*.md']),
//     // dts({
//     //     entryRoot: 'src',
//     //     tsConfigFilePath: join(__dirname, 'tsconfig.lib.json'),
//     //     skipDiagnostics: true,
//     //   }),
//   ],
//   // Uncomment this if you are using workers.
//   // worker: {
//   //  plugins: [ nxViteTsPaths() ],
//   // },
//   // Configuration for building your library.
//   // See: https://vitejs.dev/guide/build.html#library-mode
//   optimizeDeps: {
//     exclude: ['react-native', 'react-native-shimmer-placeholder'],
//   },
//   build: {
//     outDir: '../../../dist/libs/seller/cart-stack',
//     emptyOutDir: true,
//     reportCompressedSize: true,
//     commonjsOptions: {
//       transformMixedEsModules: true,
//     },
//     lib: {
//       // Could also be a dictionary or array of multiple entry points.
//       entry: resolve(__dirname, 'src/index.ts'),
//       name: 'cart-stack',
//       //   fileName: 'index',
//       // Change this to the formats you want to support.
//       // Don't forget to update your package.json as well.
//       // formats: ['es' as const],
//       formats: ['es', 'cjs'],
//       fileName: (format) => `index.${format}.js`,
//     },
//     rollupOptions: {
//       // External packages that should not be bundled into your library.
//       external: [
//         'react',
//         'react-dom',
//         'react/jsx-runtime',
//         'react-native-paper',
//         'react-native-otp-input',
//         'react-native-countdown-component',
//         'react-native-confirmation-code-field',
//         'react-native-shimmer-placeholder',
//         'react-native-pg-react-native-sdk',
//         'react-native-keyboard-aware-scroll-view',
//         'react-native-animatable',
//         'react-native-vector-icons',
//         'react-native-floating-action',
//         'react-native-parsed-text',
//         'react-native-blob-util',
//         'react-native-lightbox-v2',
//         'react-native-easy-icon',
//         /^react-native(\/.*)?$/, // Allow all react-native modules
//         /^react-native-web(\/.*)?$/,
//         /^react-native-svg(\/.*)?$/,
//         /^react-native/,
//         /^@react-native-community/,
//       ],
//     },
//   },
//   resolve: {
//     alias: {
//       '^react-native$': 'react-native-web',
//       'react-native': 'react-native-web',
//       'react-native-linear-gradient': 'react-native-web-linear-gradient',
//       'react-native-localization': 'react-localization',
//       'react-native-maps': 'react-native-web-maps',
//       'victory-native': 'victory',
//     },
//     extensions: ['.web.js', '.ts', '.tsx', '.js', '.jsx'],
//     mainFields: ['module', 'main', 'browser'],
//   },
// }));
