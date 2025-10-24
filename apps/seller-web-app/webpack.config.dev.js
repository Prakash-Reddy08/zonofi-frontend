const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { withModuleFederation } = require('@nx/react/module-federation');
const webpack = require('webpack');
const HtmlReplacementPlugin = require('./webpack-html-replacement');

const moduleFederationConfig = require('./module-federation.config');

// const CircularDependencyPlugin = require('circular-dependency-plugin');

// const SpeedMeasurePlugin = require("speed-measure-webpack-plugin");
// const smp = new SpeedMeasurePlugin();

// const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = composePlugins(
  withNx(),
  withReact(),
  async (config, { options, context }) => {
    const fromModuleFederation = await withModuleFederation({
      ...moduleFederationConfig,
    });

    config = fromModuleFederation(config, { options, context });

    console.log('using dev webpack - seller');

    config.resolve.alias = {
      'react-native$': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
      'react-native-maps': 'react-native-web-maps',
      'victory-native': 'victory',
    };

    config.watchOptions = {
      aggregateTimeout: 300,
      poll: 1000,
      ignored: /node_modules/,
    };

    config.plugins.push(
      new webpack.DefinePlugin({
        __DEV__: process.env.NODE_ENV !== 'production',
        'process.env.GTM_CONTAINER_ID': JSON.stringify(
          process.env.GTM_CONTAINER_ID
        ),
      })
    );

    // config.plugins.push(
    //   new BundleAnalyzerPlugin({
    //     analyzerMode: 'static', // Generates a static HTML file for the report
    //     reportFilename: 'report.html', // Name of the report file
    //     openAnalyzer: false, // Don't open the report automatically in the browser
    //     // ... other options
    //   })
    // );

    // Add HTML replacement plugin for GTM container ID
    const gtmContainerId = process.env.GTM_CONTAINER_ID;
    config.plugins.push(
      new HtmlReplacementPlugin({
        gtmContainerId: gtmContainerId,
      })
    );

    config.resolve.extensions.unshift('.web.js');
    config.resolve.extensions.unshift('.ts');
    config.resolve.extensions.unshift('.tsx');

    config.experiments = { outputModule: true };
    config.externalsType = 'import';
    config.output.environment = { module: true, dynamicImport: true };

    // config.plugins.push(
    //   new CircularDependencyPlugin({
    //     exclude: /node_modules/,
    //   })
    // );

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
        // include: function (content) {
        //   return (
        //     // !/\/react-native-easy-icon\//.test(content)
        //   );
        // },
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

    config.resolve.mainFields = ['browser', 'module', 'main'];
    config.module.rules = (config.module.rules || []).filter(
      (rule) => !(rule.test && rule.test.toString().includes('svg'))
    );

    // Add new SVG rules supporting both component and URL imports
    config.module.rules.push({
      test: /\.svg$/,
      oneOf: [
        // Import as React Component (default for .tsx/.jsx files)
        // Usage: import Icon from './icon.svg?component'
        {
          issuer: /\.[jt]sx?$/,
          resourceQuery: /component/,
          use: [
            {
              loader: '@svgr/webpack',
              options: {
                typescript: true,
                ext: 'tsx',
                ref: true,
                svgoConfig: {
                  plugins: [
                    {
                      name: 'preset-default',
                      params: {
                        overrides: {
                          removeViewBox: false, // Keep viewBox
                        },
                      },
                    },
                  ],
                },
              },
            },
          ],
        },
        // Import as URL with ?url query
        // Usage: import Icon from './icon.svg'
        {
          resourceQuery: { not: [/component/] },
          type: 'asset/resource',
          generator: {
            filename: 'assets/svgs/[name].[contenthash][ext]',
          },
        },
        // Fallback for other cases
        {
          type: 'asset/resource',
          generator: {
            filename: 'assets/svgs/[name].[contenthash][ext]',
          },
        },
      ],
    });

    return config;
  }
);
