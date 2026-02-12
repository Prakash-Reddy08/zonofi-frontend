const path = require('path');
const rnWebAliases = require('../rn-web-alias');
const TsconfigPathsPlugin = require('tsconfig-paths-webpack-plugin');

module.exports = function (options, context) {
  return {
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

        // CSS (runtime injection – MF safe)
        {
          test: /\.css$/,
          use: [
            'style-loader',
            {
              loader: 'css-loader',
              options: {
                sourceMap: true,
              },
            },
          ],
        },

        // SCSS / SASS
        {
          test: /\.(scss|sass)$/,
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
  };
};
