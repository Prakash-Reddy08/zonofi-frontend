const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const commonConfig = require('../../tools/webpack/webpack.common.v2');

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
module.exports = (options, context) => ({
  mode: options.mode,
  ...commonConfig(options, context),

  plugins: [
    new webpack.DefinePlugin({
      __DEV__: true,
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
      checkResource(resource) {
        return false;
      },
    }),
    new webpack.HotModuleReplacementPlugin(),
    new ReactRefreshWebpackPlugin(),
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
      remotes: {
        commerce: 'commerce@http://localhost:4201/remoteEntry.js',
        comms: 'comms@http://localhost:4202/remoteEntry.js',
        support: 'support@http://localhost:4203/remoteEntry.js',
        super_admin: 'super_admin@http://localhost:4204/remoteEntry.js',
        turnover_schemes:
          'turnover_schemes@http://localhost:4205/remoteEntry.js',
      },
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

  devServer: {
    historyApiFallback: true,
    hot: true,
    port: 4200,
    liveReload: false, // 🔴 disable full reload fallback
    client: {
      overlay: false,
    },
  },
});
