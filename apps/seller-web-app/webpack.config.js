const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');
const webpack = require('webpack');
const rnWebAliases = require('../../tools/rn-web-alias');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const { ModuleFederationPlugin } = require('webpack').container;
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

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
  return {
    mode: options.mode,

    entry: path.resolve(context.root, options.main),

    output: {
      path: path.resolve(context.root, options.outputPath),
      filename: '[name].[contenthash].js',
      chunkFilename: '[name].[contenthash].js',
      publicPath: 'auto',
      clean: true,
    },

    module: {
      rules: [
        // 🔴 ESM compatibility (RN / async-storage / expo libs)
        {
          test: /\.m?js$/,
          resolve: {
            fullySpecified: false,
          },
        },

        // 🔴 SVG support
        {
          test: /\.svg$/,
          oneOf: [
            // Import as React Component with ?component query
            // Usage: import Icon from './icon.svg?component'
            {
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
                              removeViewBox: false,
                            },
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
            // Default: Import as URL/asset for images
            // Usage: import Icon from './icon.svg'
            {
              type: 'asset/resource',
              generator: {
                filename: 'assets/svgs/[name].[contenthash][ext]',
              },
            },
          ],
        },

        {
          test: /\.(png|jpe?g|gif|webp|ico|bmp)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'assets/images/[name][hash][ext]',
          },
        },

        // 🔴 SCSS / CSS
        {
          test: /\.(scss|sass|css)$/,
          use: [
            'style-loader',
            {
              loader: 'css-loader',
              options: {
                importLoaders: 1,
                sourceMap: true,
              },
            },
            {
              loader: 'sass-loader',
              options: {
                sourceMap: true,
              },
            },
          ],
        },

        // TS / TSX
        {
          test: /\.[jt]sx?$/,
          exclude: /node_modules\/(?!(@react-native|react-native-|expo|@expo))/,
          oneOf: [
            // TSX
            {
              test: /\.tsx$/,
              use: {
                loader: 'esbuild-loader',
                options: {
                  loader: 'tsx',
                  target: 'es2018',
                  tsconfig: path.resolve(context.root, options.tsConfig),
                },
              },
            },

            // TS
            {
              test: /\.ts$/,
              use: {
                loader: 'esbuild-loader',
                options: {
                  loader: 'ts',
                  target: 'es2018',
                  tsconfig: path.resolve(context.root, options.tsConfig),
                },
              },
            },

            // JSX in JS (RN mocks, legacy files)
            {
              test: /\.jsx?$/,
              use: {
                loader: 'esbuild-loader',
                options: {
                  loader: 'jsx', // 🔴 THIS FIXES YOUR ERROR
                  target: 'es2018',
                },
              },
            },
          ],
        },
      ],
    },

    resolve: {
      extensions: ['.tsx', '.ts', '.js'],
      alias: {
        ...rnWebAliases(context.root),
      },
      plugins: [
        new TsconfigPathsPlugin({
          configFile: path.resolve(context.root, options.tsConfig),
        }),
      ],
    },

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
  };
};
