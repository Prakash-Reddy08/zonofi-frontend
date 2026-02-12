const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
const { ModuleFederationPlugin } = require('webpack').container;
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

const commonConfig = require('../../tools/webpack/webpack.common.v2');
const remotes = require('./src/assets/mf-remotes.json');

const envObject = Object.keys(process.env)
  .filter((k) => k !== 'NX_MF_DEV_REMOTES')
  .reduce((acc, key) => {
    if (typeof key === 'string') {
      acc[key] = process.env[key] ?? '';
    }
    return acc;
  }, {});

/**
 * @param {any} options
 * @param {import('@nx/devkit').ExecutorContext} context
 */
module.exports = (options, context) => {
  const baseConfig = commonConfig(options, context);

  return {
    ...baseConfig,

    mode: 'production',
    devtool: context.configurationName === 'qa' ? 'source-map' : false,

    /* MERGE rules – do NOT replace */
    module: {
      rules: [
        ...(baseConfig.module?.rules || []),

        // Plain CSS (NO sass-loader)
        {
          test: /\.css$/,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                sourceMap: false,
              },
            },
          ],
        },

        // SCSS / SASS
        {
          test: /\.(scss|sass)$/,
          use: [
            MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: {
                importLoaders: 1,
                sourceMap: false,
              },
            },
            'sass-loader',
          ],
        },
      ],
    },

    plugins: [
      ...(baseConfig.plugins || []),

      // Host-only CSS extraction
      new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
        chunkFilename: '[name].[contenthash].css',
      }),

      new webpack.DefinePlugin({
        __DEV__: context.configurationName === 'qa',
        ...Object.keys(envObject).reduce((acc, key) => {
          acc[`process.env.${key}`] = JSON.stringify(envObject[key]);
          return acc;
        }, {}),
        __RUNTIME_CONFIG__: JSON.stringify(envObject),
      }),

      new HtmlWebpackPlugin({
        template: path.resolve(
          context.root,
          'apps/seller-web-app/src/index.html'
        ),
      }),

      new webpack.IgnorePlugin({
        checkResource() {
          return false;
        },
      }),

      new webpack.ProgressPlugin({
        percentBy: 'entries',
        handler(percentage, message, ...args) {
          const percent = Math.round(percentage * 100);
          process.stdout.write(
            `\r🛠  Webpack ${percent}% ${message} ${args.join(' ')}`
          );
        },
      }),

      new ModuleFederationPlugin({
        name: 'seller-web-app',
        remotes,
        shared: {
          react: { singleton: true, eager: false, requiredVersion: false },
          'react-dom': {
            singleton: true,
            eager: false,
            requiredVersion: false,
          },
          pubnub: { singleton: true, requiredVersion: false },
          'pubnub-react': { singleton: true, requiredVersion: false },
          '@zonofi/seller-rtk-store': {
            singleton: true,
            requiredVersion: false,
          },
          'react-router-dom': { singleton: true, requiredVersion: false },
          '@zonofi/i18n': { singleton: true, requiredVersion: false },
        },
      }),

      // new BundleAnalyzerPlugin({
      //   analyzerMode: 'static',
      //   openAnalyzer: false,
      //   reportFilename: 'report.html',
      // }),
    ],

    optimization: {
      splitChunks: {
        chunks: 'all',
        maxSize: 200000,
      },
    },
  };
};
