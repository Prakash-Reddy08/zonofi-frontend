// const getWebpackConfig = require('@nx/react/plugins/webpack');
const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const webpack = require('webpack');
const withModuleFederation = require('@nx/react/module-federation');
const moduleFederationConfig = require('./module-federation.config');
const packageJson = require('../../package.json');
const TerserPlugin = require('terser-webpack-plugin');
const LodashModuleReplacementPlugin = require('lodash-webpack-plugin');
const WebpackObfuscator = require('webpack-obfuscator');
const HtmlReplacementPlugin = require('./webpack-html-replacement');

// const BundleAnalyzerPlugin =
//   require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

// const SpeedMeasurePlugin = require("speed-measure-webpack-plugin");
// const smp = new SpeedMeasurePlugin();

module.exports = composePlugins(
  withNx(),
  withReact(),
  async (config, { options, context }) => {
    const fromModuleFederation = await withModuleFederation({
      ...moduleFederationConfig,
    });

    config = fromModuleFederation(config, { options, context });
    console.log('using prod webpack - seller');

    config.resolve.alias = {
      'react-native$': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
      'react-native-maps': 'react-native-web-maps',
      'victory-native': 'victory',
    };

    config.resolve.extensions.unshift('.web.js');
    config.resolve.extensions.unshift('.ts');
    config.resolve.extensions.unshift('.tsx');

    config.experiments = { outputModule: true };
    config.externalsType = 'import';
    config.output.environment = { module: true, dynamicImport: true };
    config.plugins.push(
      new webpack.DefinePlugin({
        'process.env.NODE_ENV': JSON.stringify(
          process.env.NODE_ENV || 'development'
        ),
        __DEV__: process.env.NODE_ENV !== 'production',
        'process.env.VERSION': JSON.stringify(packageJson.version),
        'process.env.GTM_CONTAINER_ID': JSON.stringify(
          process.env.GTM_CONTAINER_ID || 'GTM-TJWGDL6N'
        ),
      })
    );

    // Add HTML replacement plugin for GTM container ID
    const gtmContainerId = process.env.GTM_CONTAINER_ID || 'GTM-TJWGDL6N';
    config.plugins.push(
      new HtmlReplacementPlugin({
        gtmContainerId: gtmContainerId,
      })
    );

    // config.plugins.push(
    //   new LodashModuleReplacementPlugin({
    //     collections: true,
    //     paths: true,
    //   })
    // );

    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /^\.\/locale$/,
        contextRegExp: /moment$/,
      })
    );

    // config.plugins.push(
    //   new WebpackObfuscator({
    //     disableConsoleOutput: true,
    //     stringArray: true,
    //     stringArrayIndexShift: true,
    //     stringArrayRotate: true,
    //     stringArrayShuffle: true,
    //     unicodeEscapeSequence: true,
    //   })
    // );

    // config.plugins.push(
    //   new BundleAnalyzerPlugin({
    //     analyzerMode: 'static', // Generates a static HTML file for the report
    //     reportFilename: 'report.html', // Name of the report file
    //     openAnalyzer: true, // Don't open the report automatically in the browser
    //     // ... other options
    //   })
    // );

    config.optimization.minimize = true;

    // config.optimization.minimizer = [
    //   new TerserPlugin({
    //     terserOptions: {
    //       compress: {
    //         drop_console: true,
    //         // minify: true,
    //       },
    //     },
    //   }),
    // ];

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
                ['transform-remove-console'],
                [
                  'babel-plugin-import',
                  {
                    libraryName: '@mui/material',
                    libraryDirectory: '',
                    camel2DashComponentName: false,
                  },
                  'core',
                ],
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
