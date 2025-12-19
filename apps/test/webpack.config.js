const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');

/**
 * @param {any} options
 * @param {import('@nx/devkit').ExecutorContext} context
 */
module.exports = (options, context) => ({
  mode: options.mode,

  entry: path.resolve(context.root, options.main),

  output: {
    path: path.resolve(context.root, options.outputPath),
    filename: 'main.js',
    publicPath: '/',
    clean: true,
  },

  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
          options: {
            transpileOnly: true,
            configFile: path.resolve(
              context.root,
              options.tsConfig // ✅ explicit tsconfig
            ),
          },
        },
      },
    ],
  },

  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    alias: {
      'react-native$': 'react-native-web', // 👈 CRITICAL
    },
    plugins: [
      new TsconfigPathsPlugin({
        configFile: path.resolve(context.root, options.tsConfig),
      }),
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: path.resolve(context.root, 'apps/test/src/index.html'),
    }),
  ],

  devServer: {
    historyApiFallback: true,
    hot: true,
    port: 4200,
  },
});
