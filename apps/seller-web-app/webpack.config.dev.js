const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { withModuleFederation } = require('@nx/react/module-federation');
const webpack = require('webpack');
// const sass = require('sass');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const moduleFederationConfig = require('./module-federation.config');

// const CircularDependencyPlugin = require('circular-dependency-plugin');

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

    console.log('using dev webpack - seller');

    config.resolve.alias = {
      'react-native$': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
      'react-native-maps': 'react-native-web-maps',
      'victory-native': 'victory',
    };

    config.plugins.push(
      new webpack.DefinePlugin({
        __DEV__: process.env.NODE_ENV !== 'production',
      })
    );

    // config.plugins.push(new MiniCssExtractPlugin({}));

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
      // {
      //   test: /\.css$/,
      //   use: [
      //     {
      //       loader: MiniCssExtractPlugin.loader,
      //       options: { esModule: true },
      //     },
      //     {
      //       loader: 'css-loader',
      //       options: { url: false },
      //     },
      //     {
      //       loader: 'postcss-loader',
      //       options: {},
      //     },
      //   ],
      // },
      // {
      //   test: /\.(scss|sass)$/,
      //   use: [
      //     {
      //       loader: MiniCssExtractPlugin.loader,
      //     },
      //     {
      //       loader: 'css-loader',
      //       options: { url: false },
      //     },
      //     {
      //       loader: 'postcss-loader',
      //       options: {},
      //     },
      //     {
      //       loader: 'sass-loader',
      //       options: {
      //         sourceMap: true,
      //       },
      //     },
      //   ],
      // },
      {
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: function (content) {
          return (
            /node_modules/.test(content) &&
            !/\/react-native-keyboard-aware-scroll-view\//.test(content) &&
            !/\/react-native-animatable\//.test(content) &&
            !/\/react-native-vector-icons\//.test(content) &&
            !/\/react-native-shimmer-placeholder\//.test(content) &&
            !/\/react-native-parallax-header\//.test(content) &&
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

    // const mods = [];
    // config.module.rules.forEach((rule) => {
    //   if (rule.test == '/\\.css$|\\.scss$|\\.sass$|\\.less$|\\.styl$/') {
    //     console.log('rule: ', rule);
    //     console.log('rule.oneOf: ', rule.oneOf);
    //     rule.oneOf.forEach((option) => {
    //       if (option.test == '/\\.scss$|\\.sass$/') {
    //         console.log('option.use: ', option.use);
    //       }
    //     });
    //   }

    //   if (rule.test != '/\\.css$|\\.scss$|\\.sass$|\\.less$|\\.styl$/') {
    //     mods.push(rule);
    //   }
    // });
    // console.log('mods: ', mods);
    // config.module.rules = mods;

    return config;
  }
);
