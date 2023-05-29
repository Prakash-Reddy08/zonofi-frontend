const getWebpackConfig = require('@nrwl/react/plugins/webpack');
const CircularDependencyPlugin = require('circular-dependency-plugin');
const webpack = require('webpack');
const withModuleFederation = require('@nx/react/module-federation');
const moduleFederationConfig = require('./module-federation.config');
const SpeedMeasurePlugin = require('speed-measure-webpack-plugin');
const smp = new SpeedMeasurePlugin();

const federatedWebpack = withModuleFederation({
  ...moduleFederationConfig,
});

module.exports = new Promise((resolve) => {
  federatedWebpack.then((fn) => {
    resolve((config) => {
      // const config = getWebpackConfig(config);
      const isProduction = config.mode === 'production';

      if (!isProduction || isProduction) {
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

        (config.experiments = { outputModule: true }),
          (config.externalsType = 'import'),
          (config.output.environment = { module: true, dynamicImport: true });
        config.plugins.push(
          new webpack.DefinePlugin({
            'process.env.NODE_ENV': JSON.stringify(
              process.env.NODE_ENV || 'development'
            ),
            __DEV__: process.env.NODE_ENV !== 'production',
          })
        );
        config.plugins.push(
          new CircularDependencyPlugin({
            exclude: /node_modules/,
          })
        );

        config.module.rules.push(
          {
            test: /\.ttf$/,
            loader: require.resolve('file-loader'),
            options: {
              esModule: false,
              name: 'static/media/[path][name].[ext]',
            },
          },
          {
            test: /\.otf$/,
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
            use: {
              loader: require.resolve('babel-loader'),
              options: {
                presets: [
                  [
                    '@nrwl/react/babel',
                    {
                      runtime: 'automatic',
                      useBuiltIns: 'usage',
                      loose: true,
                    },
                  ],
                  [
                    '@babel/preset-env',
                    {
                      useBuiltIns: 'entry',
                      loose: true,
                      shippedProposals: true,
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
                  ['@babel/plugin-transform-react-jsx', { loose: true }],
                  ['@babel/plugin-transform-private-methods', { loose: false }],
                  [
                    '@babel/plugin-transform-private-property-in-object',
                    { loose: false },
                  ],
                  [
                    '@babel/plugin-transform-class-properties',
                    { loose: false },
                  ],
                  [
                    '@babel/plugin-proposal-export-default-from',
                    { loose: true },
                  ],
                ],
              },
            },
          }
        );
      }

      // return fn(config);
      return smp.wrap(fn(config));
    });
  });
});
