import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { join, resolve } from 'path';
import federation from '@originjs/vite-plugin-federation';
import svgr from 'vite-plugin-svgr';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/apps/seller-web-app',

  server: {
    port: 4200,
    host: 'localhost',
    fs: {
      allow: ['../../'],
    },
    hmr: {
      overlay: false, // Disable the HMR overlay to reduce processing
    },
  },

  preview: {
    port: 4300,
    host: 'localhost',
  },

  plugins: [
    nxViteTsPaths(),
    // Custom plugin to handle problematic imports
    {
      name: 'vite-plugin-handle-problematic-imports',
      enforce: 'pre',
      resolveId(id) {
        // Handle full package and subpath imports
        if (
          id === 'react-native-vector-icons' ||
          id.startsWith('react-native-vector-icons/')
        ) {
          return join(__dirname, 'src/empty-module.js');
        }
        if (
          id === 'react-native-easy-icon' ||
          id.startsWith('react-native-easy-icon')
        ) {
          return join(__dirname, 'src/empty-module.js');
        }
        return null;
      },
    },
    {
      name: 'vite-plugin-handle-js-components',
      enforce: 'pre',
      transform(code, id) {
        // Check if this is a JS file from the seller-components library
        if (id.includes('seller/components/src/lib') && id.endsWith('.js')) {
          // Extract the component name from the file path
          const pathParts = id.split('/');
          const fileName = pathParts[pathParts.length - 1];
          
          // Skip index.js files - they typically just re-export components
          if (fileName === 'index.js') {
            return null;
          }

          if (fileName.includes('.styles.js') || 
          code.includes('export {') || 
          code.includes('export const') ||
            code.includes('export default')
          ) {
            return null;
          }

          const componentName = fileName.replace('.js', '');
          
          // Check if the code already has a named export
          if (!code.includes(`export { ${componentName} }`)) {
            // Add named export to match the import in component files
            return `${code}\nexport { ${componentName} };`;
          }
        }
        return null;
      },
    },
    {
      name: 'vite-plugin-handle-svg-imports',
      enforce: 'pre',
      load(id) {
        if (id.endsWith('.svg')) {
          // Create a module that exports both default and named exports
          return `
            import React from 'react';
            const SvgComponent = (props) => {
              // Import the SVG as a URL
              const svgUrl = new URL('${id}?url&raw', import.meta.url).href;
              return <img src={svgUrl} {...props} alt={props.alt || ""} />;
            };
            export default SvgComponent;
            export const ReactComponent = SvgComponent;
          `;
        }
        return null;
      },
    },
    svgr({
      include: '**/*.svg',
      exportAsDefault: true,
      svgrOptions: {
        ref: true,
        titleProp: true,
        jsxRuntime: 'automatic',
        namedExport: 'ReactComponent',
        exportType: 'named',
        plugins: ['@svgr/plugin-jsx'],
      },
      defaultExport: 'component',
    }),
    react({
      include: /\.(jsx|js|tsx|ts)$/,
      babel: {
        plugins: [['@babel/plugin-transform-react-jsx']],
      },
    }),
    federation({
      name: 'seller-web-app',
      remotes: {
        'support-web-app': 'http://localhost:4201/assets/remoteEntry.js',
        'commerce-web-app': 'http://localhost:4202/assets/remoteEntry.js',
        'super-admin-web-app': 'http://localhost:4203/assets/remoteEntry.js',
        'comms-web-app': 'http://localhost:4204/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'react-router-dom'],
    }),
  ],

  build: {
    emptyOutDir: true,
    outDir: '../../dist/apps/seller-web-app',
    reportCompressedSize: true,
    target: 'esnext',
    rollupOptions: {
      input: {
        main: join(__dirname, 'index.html'),
      },
    },
  },

  resolve: {
    alias: [
      // Map all @zonofi/* imports to their actual paths
      {
        find: /^@zonofi\/shared(.*)$/,
        replacement: resolve(__dirname, '../../libs/shared/src$1'),
      },
      {
        find: /^@zonofi\/seller-rtk-store(.*)$/,
        replacement: resolve(__dirname, '../../libs/seller/rtk-store/src$1'),
      },
      {
        find: /^@zonofi\/seller-design-system(.*)$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/design-system/src$1'
        ),
      },
      {
        find: /^@zonofi\/seller-components(.*)$/,
        replacement: resolve(__dirname, '../../libs/seller/components/src$1'),
      },
      {
        find: /^@zonofi\/zo-components(.*)$/,
        replacement: resolve(__dirname, '../../libs/zo-components/src$1'),
      },
      {
        find: /^@zonofi\/common(.*)$/,
        replacement: resolve(__dirname, '../../libs/common/src$1'),
      },
      {
        find: /^@zonofi\/zono-app(.*)$/,
        replacement: resolve(__dirname, '../../libs/zono-app/src$1'),
      },
      {
        find: /^@zonofi\/zono-money-store(.*)$/,
        replacement: resolve(__dirname, '../../libs/zono-money-store/src$1'),
      },
      {
        find: /^@zonofi\/zono-money-helpers(.*)$/,
        replacement: resolve(__dirname, '../../libs/zono-money-helpers/src$1'),
      },

      // SVG specific aliases
      {
        find: /^svgs\/(.*)$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/components/src/lib/Assets/svgs/$1'
        ),
      },
      {
        find: /@id\/svgs\/(.*)$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/components/src/lib/Assets/svgs/$1'
        ),
      },

      // React Native related aliases
      { find: 'react-native', replacement: 'react-native-web' },
      {
        find: 'react-native-linear-gradient',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-reanimated',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-gesture-handler',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-safe-area-context',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-keyboard-aware-scroll-view',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-svg',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-screens',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: '@react-navigation/drawer',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: '@react-navigation/native',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      // Make sure this order is correct — wildcard comes first
      {
        find: /^react-native-vector-icons\/(.*)$/,
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-vector-icons',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-easy-icon',
        replacement: join(__dirname, 'src/empty-module.js'),
      },

      // Handle specific React Native internal imports
      {
        find: 'react-native/Libraries/Utilities/codegenNativeComponent',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: /^react-native\/Libraries\/(.*)$/,
        replacement: join(__dirname, 'src/empty-module.js'),
      },
    ],
    extensions: [
      '.web.js',
      '.web.jsx',
      '.web.ts',
      '.web.tsx',
      '.js',
      '.jsx',
      '.ts',
      '.tsx',
      '.json',
    ],
    mainFields: ['browser', 'module', 'main'],
  },

  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'react-native-shimmer-placeholder',
    ],
    exclude: [
      'react-native',
      'react-native-linear-gradient',
      'react-native-reanimated',
      'react-native-gesture-handler',
      'react-native-safe-area-context',
      'react-native-keyboard-aware-scroll-view',
      'react-native-svg',
      'react-native-screens',
      '@react-navigation/drawer',
      '@react-navigation/native',
      'react-native-vector-icons',
      'react-native-easy-icon',
      'react-native-*',
    ],
    esbuildOptions: {
      jsx: 'automatic',
      jsxFactory: 'React.createElement',
      jsxFragment: 'React.Fragment',
      loader: {
        '.js': 'jsx',
        '.ts': 'ts',
        '.svg': 'dataurl',
      },
    },
  },

  ssr: {
    noExternal: ['react-native-web', 'react-native-shimmer-placeholder'],
  },

  esbuild: {
    jsx: 'automatic',
    // loader: { '.js': 'jsx' },
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    logOverride: {
      'unsupported-jsx-comment': 'silent',
    },
  },

  define: {
    __DEV__: JSON.stringify(true),
    Platform: JSON.stringify({ OS: 'web' }),
    process: {
      env: {
        NODE_ENV: JSON.stringify('development'),
      },
    },
  },
});
