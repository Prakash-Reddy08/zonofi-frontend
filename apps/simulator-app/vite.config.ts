/// <reference types='vitest' />
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import svgr from 'vite-plugin-svgr';
// import federation from '@originjs/vite-plugin-federation';
import { federation } from '@module-federation/vite';
import path from 'path';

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
    port: 4200,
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
    svgr({
      svgrOptions: {
        plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
        svgoConfig: {
          plugins: [
            {
              name: 'removeViewBox',
              active: false,
            },
          ],
        },
        exportType: 'default',
        namedExport: 'ReactComponent',
        ref: false,
        titleProp: true,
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
    }),
    react(),
    federation({
      dev: true,
      name: 'gandalf',
      remotes: {
        'chat-simulator-app': {
          type: 'module',
          name: 'chat-simulator-app',
          entry: 'http://localhost:4205/remoteEntry.js',
        },
      },
    }),
    nxViteTsPaths(),
  ],

  // Uncomment this if you are using workers.
  // worker: {
  //  plugins: [ nxViteTsPaths() ],
  // },
  resolve: {
    dedupe: ['react', 'react-dom', 'react-redux', '@reduxjs/toolkit'],

    // alias: [
    //   { find: /^react-native$/, replacement: 'react-native-web' },
    //   {
    //     find: 'react-native-linear-gradient',
    //     replacement: 'react-native-web-linear-gradient',
    //   },
    //   { find: 'react-native-localization', replacement: 'react-localization' },
    //   { find: 'react-native-maps', replacement: 'react-native-web-maps' },
    //   { find: 'victory-native', replacement: 'victory' },
    //   // React Native mocks
    //   {
    //     find: 'react-native-fast-image',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-fast-image.js'
    //     ),
    //   },
    //   {
    //     find: 'react-native-svg',
    //     replacement: path.resolve(__dirname, '../../mocks/react-native-svg.js'),
    //   },
    //   {
    //     find: 'react-native-gesture-handler',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-gesture-handler.js'
    //     ),
    //   },
    //   {
    //     find: 'react-native-reanimated',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-reanimated.js'
    //     ),
    //   },
    //   {
    //     find: 'react-native-safe-area-context',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-safe-area-context.js'
    //     ),
    //   },
    //   {
    //     find: '@react-native-async-storage/async-storage',
    //     replacement: path.resolve(__dirname, '../../mocks/async-storage.js'),
    //   },
    //   {
    //     find: '@react-native-community/netinfo',
    //     replacement: path.resolve(__dirname, '../../mocks/netinfo.js'),
    //   },
    //   {
    //     find: 'react-native-device-info',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-device-info.js'
    //     ),
    //   },
    //   {
    //     find: 'react-native-permissions',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-permissions.js'
    //     ),
    //   },
    //   {
    //     find: 'react-native-blob-util',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-blob-util.js'
    //     ),
    //   },
    //   {
    //     find: 'react-native-shimmer-placeholder',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-shimmer-placeholder.js'
    //     ),
    //   },
    //   {
    //     find: 'react-native-vector-icons',
    //     replacement: path.resolve(
    //       __dirname,
    //       '../../mocks/react-native-vector-icons'
    //     ),
    //   },
    // ],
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
