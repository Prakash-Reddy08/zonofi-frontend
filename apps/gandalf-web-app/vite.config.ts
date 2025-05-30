/// <reference types='vitest' />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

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

  plugins: [react(), nxViteTsPaths()],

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
  exclude: ['react-native', 'node_modules'],
  },

   build: {
    commonjsOptions: {
      exclude: [
        /node_modules/,
      ],
    },
    rollupOptions: {
      // plugins: [rollupNodePolyFill()],
    },
  },

  define: {
    'import.meta.vitest': undefined,
    'process.env': {},
      __DEV__: process.env.NODE_ENV !== 'production',
  },
});
