const { composePlugins, withNx } = require('@nx/webpack');
// const { withReact } = require('@nx/react');
const webpack = require('webpack');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const TerserPlugin = require('terser-webpack-plugin');
const LodashModuleReplacementPlugin = require('lodash-webpack-plugin');
const WebpackObfuscator = require('webpack-obfuscator');

module.exports = composePlugins(withNx(), async (config) => {
  config.resolve.alias = {
    'react-native$': 'react-native-web',
    'react-native-linear-gradient': 'react-native-web-linear-gradient',
    'react-native-localization': 'react-localization',
    'react-native-maps': 'react-native-web-maps',
    'victory-native': 'victory',
  };

  if (process.env.ANALYZE) {
    config.plugins.push(
      new BundleAnalyzerPlugin({
        analyzerMode: 'server',
        analyzerPort: 8888,
        openAnalyzer: true,
      })
    );
  }

  config.plugins.push(
    new webpack.DefinePlugin({
      __DEV__: process.env.NODE_ENV !== 'production',
    })
  );

  config.resolve.extensions.unshift('.web.js');
  config.resolve.extensions.unshift('.ts');
  config.resolve.extensions.unshift('.tsx');

  config.experiments = { outputModule: true };
  config.externalsType = 'import';
  config.output.environment = { module: true, dynamicImport: true };

  // Production specific configs ========================

  config.mode = 'production';
  config.optimization = {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: true, // Remove console.logs for production
          },
        },
      }),
    ],
    splitChunks: {
      chunks: 'all', // Enable code splitting
    },
  };

  config.plugins.push(
    new webpack.IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/,
    })
  );

  config.plugins.push(
    new LodashModuleReplacementPlugin({
      collections: true,
      paths: true,
    })
  );

  config.plugins.push(
    new WebpackObfuscator({
      disableConsoleOutput: true,
      stringArray: true,
      stringArrayIndexShift: true,
      stringArrayRotate: true,
      stringArrayShuffle: true,
      unicodeEscapeSequence: true,
    })
  );

  // ======================================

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
      test: /\.(js|jsx|ts|tsx)$/,
      exclude: function (content) {
        return (
          /node_modules/.test(content) &&
          !/\/react-native-paper\//.test(content) &&
          !/\/react-native-otp-input\//.test(content) &&
          !/\/react-native-countdown-component\//.test(content) &&
          !/\/react-native-confirmation-code-field\//.test(content) &&
          !/\/react-native-shimmer-placeholder\//.test(content) &&
          !/\/react-native-pg-react-native-sdk\//.test(content) &&
          !/\/react-native-keyboard-aware-scroll-view\//.test(content) &&
          !/\/react-native-animatable\//.test(content) &&
          !/\/react-native-vector-icons\//.test(content) &&
          !/\/react-native-floating-action\//.test(content) &&
          !/\/react-native-parsed-text\//.test(content) &&
          !/\/react-native-blob-util\//.test(content) &&
          !/\/react-native-lightbox-v2\//.test(content) &&
          !/\/react-native-easy-icon\//.test(content)
        );
      },
      use: [
        {
          loader: 'thread-loader',
          options: {
            // Number of worker threads to use, default is the number of CPU cores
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
                    'react-native-linear-gradient':
                      'react-native-web-linear-gradient',
                    'react-native-localization': 'react-localization',
                    'react-native-maps': 'react-native-web-maps',
                    'victory-native': 'victory',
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

  return config;
});
