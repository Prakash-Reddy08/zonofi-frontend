import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { join, resolve } from 'path';
import svgr from 'vite-plugin-svgr';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { viteCommonjs } from '@originjs/vite-plugin-commonjs';

export default defineConfig({
  root: __dirname,
  cacheDir: '../../node_modules/.vite/apps/comms-web-app',
  publicDir: 'public',
  
  assetsInclude: ['**/*.png', '**/*.jpg', '**/*.jpeg', '**/*.gif'],

  // define: {
  //   global: 'globalThis',
  // },

  server: {
    port: 4202,
    host: 'localhost',
    fs: {
      allow: ['../../'],
    },
    hmr: {
      overlay: false, // Disable the HMR overlay to reduce processing
    },
  },

  preview: {
    port: 4302,
    host: 'localhost',
  },

  plugins: [
    nxViteTsPaths(),
    viteCommonjs(),
    // Custom plugin to handle subpath imports during build
    {
      name: 'vite-plugin-handle-subpath-imports',
      enforce: 'pre',
      resolveId(id) {
        // Handle @zonofi/comms-threads-stack subpath imports
        if (id.startsWith('@zonofi/comms-threads-stack/')) {
          const subpath = id.replace('@zonofi/comms-threads-stack/', '');
          return resolve(__dirname, `../../libs/communication/threads-stack/src/lib/${subpath}/index.ts`);
        }
        return null;
      },
    },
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

          if (
            fileName.includes('.styles.js') ||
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
      name: 'vite-plugin-handle-icon-imports',
      enforce: 'pre',
      resolveId(id) {
        // Check if the import is for an icon from the seller components library
        if (id.includes('libs/seller/components/src/lib/Icons')) {
          return id;
        }
        return null;
      },
      load(id) {
        if (id.includes('libs/seller/components/src/lib/Icons')) {
          // Create a module that exports the icon components
          return `
            import React from 'react';
            
            const IconComponent = (props) => {
              return React.createElement('div', {
                ...props,
                style: { 
                  width: props.width || '16px', 
                  height: props.height || '16px',
                  display: 'inline-block'
                }
              });
            };
            
            export const CheckCircleIcon = IconComponent;
            export const CircleIcon = IconComponent;
            export const CustomersEmptyIcon = IconComponent;
            export const PaymentFailed = IconComponent;
            // Add other icons as needed
            
            export default {
              CheckCircleIcon,
              CircleIcon,
              CustomersEmptyIcon,
              PaymentFailed
            };
          `;
        }
        return null;
      },
    },
    // Handle SVGs with dual exports (URL + ReactComponent)
    {
      name: 'vite-plugin-dual-svg-imports',
      enforce: 'pre',
      async load(id) {
        if (id.endsWith('.svg') && !id.includes('?')) {
          // For regular .svg imports, return both default and named exports
          const svgPath = id;
          return `
            import svgUrl from "${svgPath}?url";
            import { default as ReactComponent } from "${svgPath}?react";
            export default svgUrl;
            export { ReactComponent };
          `;
        }
        return null;
      },
    },
    svgr({
      include: '**/*.svg?react',
      exclude: '',
      svgrOptions: {
        ref: true,
        titleProp: true,
        jsxRuntime: 'classic',
        exportType: 'default',
        plugins: ['@svgr/plugin-jsx'],
      },
    }),
    react({
      include: /\.(jsx|js|tsx|ts)$/,
      babel: {
        plugins: [['@babel/plugin-transform-react-jsx', { runtime: 'automatic' }]],
      },
      jsxRuntime: 'automatic',
    }),
    // federation({
    //   name: 'seller-web-app',
    //   remotes: {
    //     'support-web-app': {
    //       external: 'http://localhost:4203/assets/remoteEntry.js',
    //       externalType: 'url',
    //       from: 'vite',
    //     },
    //     'commerce-web-app': {
    //       external: 'http://localhost:4201/assets/remoteEntry.js',
    //       externalType: 'url',
    //       from: 'vite',
    //     },
    //     'super-admin-web-app': {
    //       external: 'http://localhost:4204/assets/remoteEntry.js',
    //       externalType: 'url',
    //       from: 'vite',
    //     },
    //     'comms-web-app': {
    //       external: 'http://localhost:4202/assets/remoteEntry.js',
    //       externalType: 'url',
    //       from: 'vite',
    //     },
    //   },
    //   shared: {
    //     react: '^18.2.0',
    //     'react-dom': '^18.2.0',
    //     'react-router-dom': {},
    //     // 'react-icons': {},
    //     // 'lucide-react': {},
    //   },
    // }),
  ],

  build: {
    emptyOutDir: true,
    outDir: '../../dist/apps/comms-web-app',
    reportCompressedSize: true,
    target: 'esnext',
    rollupOptions: {
      input: {
        main: join(__dirname, 'index.html'),
      },
    },
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },

  resolve: {
    alias: [
      // Map all @zonofi/* imports to their actual paths
      // Shared library
      {
        find: /^@zonofi\/shared$/,
        replacement: resolve(__dirname, '../../libs/shared/src/index.ts'),
      },
      {
        find: /^@zonofi\/shared\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/shared/src/$1'),
      },
      {
        find: /^@zonofi\/shared\/constants$/,
        replacement: resolve(__dirname, '../../libs/shared/src/constants.ts'),
      },

      // Seller RTK Store
      {
        find: /^@zonofi\/seller-rtk-store$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/rtk-store/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/seller-rtk-store\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/seller/rtk-store/src/$1'),
      },

      // Seller Design System
      {
        find: /^@zonofi\/seller-design-system$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/design-system/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/seller-design-system\/(.*)$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/design-system/src/$1'
        ),
      },

      // Seller ERP Stack
      {
        find: /^@zonofi\/seller-erp-stack$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/erp-stack/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/seller-erp-stack\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/seller/erp-stack/src/$1'),
      },

      // Seller Sign-up Stack
      {
        find: /^@zonofi\/seller-sign-up-stack$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/sign-up-stack/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/seller-sign-up-stack\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/seller/sign-up-stack/src/$1'),
      },

      // Seller Components
      {
        find: /^@zonofi\/seller-components$/,
        replacement: resolve(
          __dirname,
          '../../libs/seller/components/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/seller-components\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/seller/components/src/$1'),
      },

      // Zo Components
      {
        find: /^@zonofi\/zo-components$/,
        replacement: resolve(
          __dirname,
          '../../libs/zo-components/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/zo-components\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/zo-components/src/$1'),
      },

      // Common
      {
        find: /^@zonofi\/common$/,
        replacement: resolve(__dirname, '../../libs/common/src/index.ts'),
      },
      {
        find: /^@zonofi\/common\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/common/src/$1'),
      },

      // Zono App
      {
        find: /^@zonofi\/zono-app$/,
        replacement: resolve(__dirname, '../../libs/zono-app/src/index.ts'),
      },
      {
        find: /^@zonofi\/zono-app\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/zono-app/src/$1'),
      },

      // Zono Money Store
      {
        find: /^@zonofi\/zono-money-store$/,
        replacement: resolve(
          __dirname,
          '../../libs/zono-money-store/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/zono-money-store\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/zono-money-store/src/$1'),
      },

      // Zono Money Helpers
      {
        find: /^@zonofi\/zono-money-helpers$/,
        replacement: resolve(
          __dirname,
          '../../libs/zono-money-helpers/src/index.ts'
        ),
      },
      {
        find: /^@zonofi\/zono-money-helpers\/(.*)$/,
        replacement: resolve(__dirname, '../../libs/zono-money-helpers/src/$1'),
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
      {
        find: 'react-native-shimmer-placeholder',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-countdown-component',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-confirmation-code-field',
        replacement: join(__dirname, 'src/empty-module.js'),
      },
      {
        find: 'react-native-animatable',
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
      {
        find: /^@zonofi\/seller\/components\/lib\/Icons$/,
        replacement: join(__dirname, 'src/icon-mocks.js'),
      },
      {
        find: 'react-native-maps',
        replacement: resolve(__dirname, './src/react-native-maps.js'),
      },
      // Mock React Native utilities that don't exist in web
      {
        find: 'react-native/Libraries/Utilities/codegenNativeCommands',
        replacement: resolve(__dirname, './src/empty-module.js'),
      },
      // Add mock for seller components
      {
        find: 'react-native-maps',
        replacement: resolve(__dirname, './src/mocks/react-native-maps.js'),
      },
      // Add other React Native module mocks as needed
      {
        find: 'react-native-localization',
        replacement: resolve(
          __dirname,
          './src/mocks/react-native-localization.js'
        ),
      },
      {
        find: '@react-navigation/elements',
        replacement: resolve(__dirname, './src/mocks/react-navigation.js'),
      },
      {
        find: '@react-navigation/stack',
        replacement: resolve(__dirname, './src/mocks/react-navigation.js'),
      },
      {
        find: '@react-navigation/bottom-tabs',
        replacement: resolve(__dirname, './src/mocks/react-navigation.js'),
      },

      // MUI aliases to ensure proper imports
      {
        find: /^@mui\/material$/,
        replacement: '@mui/material',
      },
      {
        find: /^@mui\/system$/,
        replacement: '@mui/system',
      },
      {
        find: /^@mui\/icons-material$/,
        replacement: '@mui/icons-material',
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
    preserveSymlinks: true,
  },

  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@mui/material',
      '@mui/system',
      '@mui/icons-material',
      '@mui/lab',
      '@mui/base',
      '@emotion/react',
      '@emotion/styled',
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
      'react-native-shimmer-placeholder',
      'react-native-countdown-component',
      'react-native-confirmation-code-field',
      'react-native-animatable',
      'react-native-*',
    ],
    esbuildOptions: {
      jsx: 'automatic',
      jsxFactory: 'React.createElement',
      jsxFragment: 'React.Fragment',
      loader: {
        '.js': 'jsx',
        '.ts': 'ts',
      },
      resolveExtensions: ['.web.js', '.js', '.ts', '.jsx', '.tsx'],
    },
  },

  ssr: {
    noExternal: [
      'react-native-web', 
      '@mui/material',
      '@mui/system',
      '@mui/icons-material',
      '@mui/lab',
      '@mui/base',
    ],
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
    // Platform: JSON.stringify({ OS: 'web' }), // Removed - this interferes with react-native imports
    'process.env.NODE_ENV': JSON.stringify('development'),
  },
});
