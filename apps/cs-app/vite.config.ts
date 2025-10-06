/// <reference types='vitest' />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from 'vite-plugin-svgr';
import path from 'path';
import bundleSizeTracker from 'vite-plugin-bundle-size-tracker';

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
  server: {
    port: 4209,
    host: 'localhost',
    cors: true,
    hmr: true,
    watch: {
      usePolling: true,
    },
  },

  preview: {
    port: 4200,
    host: 'localhost',
  },

  plugins: [
    stripVQueryForDeps(),
    bundleSizeTracker({
      threshold: 5,
      outputJson: true,
    }),
    svgr({
      svgrOptions: {
        plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
        svgoConfig: {
          plugins: [
            {
              name: 'removeViewBox',
              active: false,
            },
            {
              name: 'removeDimensions',
              active: false,
            },
          ],
        },
        exportType: 'default',
        namedExport: 'ReactComponent',
        ref: true,
        titleProp: true,
        descProp: true,
        template: (variables, { tpl }) => {
          return tpl`
${variables.imports};
${variables.interfaces};
const ${variables.componentName} = (${variables.props}) => (
  ${variables.jsx}
);
${variables.componentName}.displayName = "${variables.componentName}";
export { ${variables.componentName} as ReactComponent };
export default ${variables.componentName};
`;
        },
      },
      include: '**/*.svg',
      exclude: [],
    }),
    react(),
    nxViteTsPaths(),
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
      // React Native mocks
      {
        find: 'react-native-fast-image',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-fast-image.js'
        ),
      },
      {
        find: 'react-native-svg',
        replacement: path.resolve(__dirname, '../../mocks/react-native-svg.js'),
      },
      {
        find: 'react-native-gesture-handler',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-gesture-handler.js'
        ),
      },
      {
        find: 'react-native-reanimated',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-reanimated.js'
        ),
      },
      {
        find: 'react-native-safe-area-context',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-safe-area-context.js'
        ),
      },
      {
        find: '@react-native-async-storage/async-storage',
        replacement: path.resolve(__dirname, '../../mocks/async-storage.js'),
      },
      {
        find: '@react-native-community/netinfo',
        replacement: path.resolve(__dirname, '../../mocks/netinfo.js'),
      },
      {
        find: 'react-native-device-info',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-device-info.js'
        ),
      },
      {
        find: 'react-native-permissions',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-permissions.js'
        ),
      },
      {
        find: 'react-native-blob-util',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-blob-util.js'
        ),
      },
      {
        find: 'react-native-shimmer-placeholder',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-shimmer-placeholder.js'
        ),
      },
      {
        find: 'react-native-vector-icons',
        replacement: path.resolve(
          __dirname,
          '../../mocks/react-native-vector-icons'
        ),
      },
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
    assetsInlineLimit: 0, // Prevent font files from being inlined as base64
    rollupOptions: {
      input: {
        index: 'apps/cs-app/index.html',
        main: 'apps/cs-app/src/main.tsx',
        launcher: 'apps/cs-app/src/launcher.ts',
      },
      output: {
        entryFileNames: 'assets/[name].js', // This will generate launcher.js, main.js
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          // Ensure font files keep their original names and extensions
          if (
            assetInfo.name?.endsWith('.otf') ||
            assetInfo.name?.endsWith('.ttf') ||
            assetInfo.name?.endsWith('.woff') ||
            assetInfo.name?.endsWith('.woff2')
          ) {
            return 'assets/fonts/[name]-[hash][extname]';
          }
          // Ensure SVG files are properly named
          if (assetInfo.name?.endsWith('.svg')) {
            return 'assets/svgs/[name]-[hash][extname]';
          }
          // Handle other image files
          if (assetInfo.name?.match(/\.(png|jpg|jpeg|gif|webp|ico)$/)) {
            return 'assets/images/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
      external: [],
    },
  },
});
