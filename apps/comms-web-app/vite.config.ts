import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import path from 'path';
export default defineConfig({
  root: path.resolve(__dirname, 'src'),
  plugins: [
    react(),
    federation({
      name: 'comms-web-app',
      filename: 'remoteEntry.js',
      exposes: {
        './Module': './src/remote-entry.ts',
      },
      shared: ['react', 'react-dom'],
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
    extensions: ['.web.js', '.ts', '.tsx', '.js', '.jsx'],
  },
  define: {
    __DEV__: process.env.NODE_ENV !== 'production',
  },
  server: {
    port: 4202,
    watch: {
      ignored: ['node_modules'],
    },
  },
});
