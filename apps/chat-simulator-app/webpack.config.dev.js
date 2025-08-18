const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const webpack = require('webpack');
const { withModuleFederation } = require('@nx/react/module-federation');
const path = require('path');

const moduleFederationConfig = require('./module-federation.config.js');

module.exports = composePlugins(
  withNx(),
  withReact(),
  async (config, { options, context }) => {
    console.log('using dev webpack - chat-simulator');

    const fromModuleFederation = await withModuleFederation({
      ...moduleFederationConfig,
    });

    config = fromModuleFederation(config, { options, context });

    config.resolve.alias = {
      'react-native$': 'react-native-web',
      // Ensure single React instance with proper subpath support
      react: path.dirname(require.resolve('react/package.json')),
      'react/jsx-runtime': require.resolve('react/jsx-runtime'),
      'react-dom': path.dirname(require.resolve('react-dom/package.json')),
      'react-dom/client': require.resolve('react-dom/client'),
      'react-native-fast-image': require.resolve(
        '../../mocks/react-native-fast-image.js'
      ),
      'react-native-svg': require.resolve('../../mocks/react-native-svg.js'),
      'react-native-gesture-handler': require.resolve(
        '../../mocks/react-native-gesture-handler.js'
      ),
      'react-native-reanimated': require.resolve(
        '../../mocks/react-native-reanimated.js'
      ),
      'react-native-safe-area-context': require.resolve(
        '../../mocks/react-native-safe-area-context.js'
      ),
      '@react-native-async-storage/async-storage': require.resolve(
        '../../mocks/async-storage.js'
      ),
      '@react-native-community/netinfo': require.resolve(
        '../../mocks/netinfo.js'
      ),
      'react-native-device-info': require.resolve(
        '../../mocks/react-native-device-info.js'
      ),
      'react-native-permissions': require.resolve(
        '../../mocks/react-native-permissions.js'
      ),
      'react-native-blob-util': require.resolve(
        '../../mocks/react-native-blob-util.js'
      ),
      'react-native-linear-gradient': require.resolve(
        '../../mocks/react-native-linear-gradient.jsx'
      ),
      'react-native-localization': require.resolve(
        '../../mocks/react-native-localization.js'
      ),
    };

    config.watchOptions = {
      aggregateTimeout: 300,
      poll: 1000,
      ignored: /node_modules/,
    };

    config.plugins.push(
      new webpack.DefinePlugin({
        __DEV__: process.env.NODE_ENV !== 'production',
      })
    );

    config.resolve.extensions.unshift('.web.js');
    config.resolve.extensions.unshift('.ts');
    config.resolve.extensions.unshift('.tsx');

    config.module.rules.push(
      {
        test: /\.(ttf|otf)$/i,
        loader: require.resolve('file-loader'),
        options: {
          esModule: false,
          name: 'static/media/[path][name].[ext]',
        },
      },
      {
        test: /\.svg$/,
        use: [
          {
            loader: '@svgr/webpack',
            options: {
              exportType: 'default',
              namedExport: 'ReactComponent',
              ref: true,
              svgo: false,
              titleProp: true,
            },
          },
          {
            loader: 'url-loader',
            options: {
              limit: 8192,
              name: 'static/media/[name].[hash].[ext]',
            },
          },
        ],
      },
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: function (content) {
          return (
            /node_modules/.test(content) &&
            !/\/react-native-keyboard-aware-scroll-view\//.test(content) &&
            !/\/react-native-animatable\//.test(content) &&
            !/\/react-native-vector-icons\//.test(content) &&
            !/\/react-native-shimmer-placeholder\//.test(content) &&
            !/\/react-native-floating-action\//.test(content) &&
            !/\/react-native-parsed-text\//.test(content) &&
            !/\/react-native-floating-action\//.test(content) &&
            !/\/react-native-countdown-component\//.test(content) &&
            !/\/react-native-confirmation-code-field\//.test(content) &&
            !/\/react-native-blob-util\//.test(content) &&
            !/\/react-native-lightbox-v2\//.test(content) &&
            !/\/react-native-easy-icon\//.test(content)
          );
        },
        use: [
          {
            loader: 'thread-loader',
            options: {
              workers: require('os').cpus.length,
              workerParallelJobs: 2000,
              poolRespawn: false,
              poolTimeout: 4000,
              poolParallelJobs: 200,
              workerNodeArgs: ['--max-old-space-size=16384'],
            },
          },
          {
            loader: require.resolve('babel-loader'),
            options: {
              cacheDirectory: true,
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
                    },
                  },
                ],
                ['react-native-web'],
                ['@babel/plugin-proposal-private-methods', { loose: true }],
                [
                  '@babel/plugin-proposal-private-property-in-object',
                  { loose: true },
                ],
                ['@babel/plugin-proposal-class-properties', { loose: true }],
                ['@babel/plugin-transform-react-jsx', { loose: true }],
                ['@babel/plugin-proposal-export-default-from', { loose: true }],
                ['@babel/plugin-transform-private-methods', { loose: false }],
              ],
            },
          },
        ],
      }
    );

    config.resolve.mainFields = ['browser', 'module', 'main'];

    return config;
  }
);
