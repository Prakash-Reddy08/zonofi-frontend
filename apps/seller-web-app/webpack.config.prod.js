// const getWebpackConfig = require('@nrwl/react/plugins/webpack');
const CircularDependencyPlugin = require('circular-dependency-plugin');
const webpack = require('webpack');
const withModuleFederation = require('@nrwl/react/module-federation');
const moduleFederationConfig = require('./module-federation.config');
const packageJson = require('../../package.json');
const TerserPlugin = require('terser-webpack-plugin');
const LodashModuleReplacementPlugin = require('lodash-webpack-plugin');
const WebpackObfuscator = require('webpack-obfuscator');

// const BundleAnalyzerPlugin =
//   require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

// const SpeedMeasurePlugin = require("speed-measure-webpack-plugin");
// const smp = new SpeedMeasurePlugin();

const federatedWebpack = withModuleFederation({
  ...moduleFederationConfig,
});

module.exports = new Promise((resolve) => {
  federatedWebpack.then((fn) => {
    // resolve(smp.wrap((config) => {
    resolve((config) => {
      // getWebpackConfig(config);
      console.log('using prod webpack - seller');

      const babelPlugins = [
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
        ['@babel/plugin-proposal-private-methods', { loose: true }],
        ['@babel/plugin-proposal-private-property-in-object', { loose: true }],
        ['@babel/plugin-proposal-class-properties', { loose: true }],
        ['@babel/plugin-transform-react-jsx', { loose: true }],
        ['@babel/plugin-proposal-export-default-from', { loose: true }],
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
      ];

      config.resolve.alias = {
        'react-native': 'react-native-web',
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
        })
      );
      // config.plugins.push(
      //   new CircularDependencyPlugin({
      //     exclude: /node_modules/,
      //   })
      // );

      // config.plugins.push(
      //   new LodashModuleReplacementPlugin({
      //     collections: true,
      //     paths: true,
      //   })
      // );

      // config.plugins.push(
      //   new webpack.IgnorePlugin({
      //     resourceRegExp: /^\.\/locale$/,
      //     contextRegExp: /moment$/,
      //   })
      // );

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
      //         minify: true,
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
              !/\/react-native-reanimated\//.test(content) &&
              !/\/react-native-shimmer-placeholder\//.test(content) &&
              !/\/react-native-parallax-header\//.test(content) &&
              !/\/react-native-floating-action\//.test(content) &&
              !/\/react-native-parsed-text\//.test(content) &&
              !/\/react-native-gifted-chat\//.test(content) &&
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
          //     // !/\/react-native-reanimated\//.test(content) &&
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
                    '@nrwl/react/babel',
                    {
                      runtime: 'automatic',
                      importSource: 'react',
                      useBuiltIns: 'usage',
                      loose: true,
                      decorators: {
                        decoratorsBeforeExport: true,
                        legacy: false,
                      },
                      classProperties: {
                        loose: false,
                      },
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
                plugins: babelPlugins,
              },
            },
          ],
        }
      );

      return fn(config);
      // }));
    });
  });
});
