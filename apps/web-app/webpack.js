const getWebpackConfig = require('@nrwl/react/plugins/webpack');
function getCustomWebpackConfig(webpackConfig) {
  const config = getWebpackConfig(webpackConfig);
  const isProduction = webpackConfig.mode === 'production';
  if (!isProduction) {
    config.resolve.alias = {
      'react-native': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
    };
    config.module.rules.push(
      {
        test: /\.ttf$/,
        loader: require.resolve('file-loader'),
        options: { esModule: false, name: 'static/media/[path][name].[ext]' },
      },
      {
        test: /\.otf$/,
        loader: require.resolve('file-loader'),
        options: { esModule: false, name: 'static/media/[path][name].[ext]' },
      },
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules[/\\](?!react-native-vector-icons)/,
        use: {
          loader: require.resolve('@nrwl/web/src/utils/web-babel-loader.js'),
          options: {
            presets: [
              [
                '@nrwl/react/babel',
                {
                  runtime: 'automatic',
                  useBuiltIns: 'usage',
                },
              ],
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
                  },
                },
              ],
            ],
          },
        },
      },
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules[/\\](?!react-native-countdown-component)/,
        use: {
          loader: require.resolve('@nrwl/web/src/utils/web-babel-loader.js'),
          options: {
            presets: [
              [
                '@nrwl/react/babel',
                {
                  runtime: 'automatic',
                  useBuiltIns: 'usage',
                },
              ],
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
                  },
                },
              ],
            ],
          },
        },
      },
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules[/\\](?!@twotalltotems)/,
        use: {
          loader: require.resolve('@nrwl/web/src/utils/web-babel-loader.js'),
          options: {
            presets: [
              [
                '@nrwl/react/babel',
                {
                  runtime: 'automatic',
                  useBuiltIns: 'usage',
                },
              ],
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
                  },
                },
              ],
            ],
          },
        },
      },
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules[/\\](?!react-native-confirmation-code-field)/,
        use: {
        loader: require.resolve('@nrwl/web/src/utils/web-babel-loader.js'),
        options: {
        presets: [
        [
        '@nrwl/react/babel',
        {
        runtime: 'automatic',
        useBuiltIns: 'usage',
        },
        ],
        ],
        plugins: [
        ["module-resolver", {
        "alias": {
        "^react-native$": "react-native-web",
        "react-native-linear-gradient": "react-native-web-linear-gradient",
        "react-native-localization": "react-localization"
        }
        }]
        ],
        },
        },
        },
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules[/\\](?!react-native-shimmer-placeholder)/,
          use: {
          loader: require.resolve('@nrwl/web/src/utils/web-babel-loader.js'),
          options: {
          presets: [
          [
          '@nrwl/react/babel',
          {
          runtime: 'automatic',
          useBuiltIns: 'usage',
          },
          ],
          ],
          plugins: [
          ["module-resolver", {
          "alias": {
          "^react-native$": "react-native-web",
          "react-native-linear-gradient": "react-native-web-linear-gradient",
          "react-native-localization": "react-localization"
          }
          }]
          ],
          },
          },
          },  
    );
  }
  return config;
}
module.exports = getCustomWebpackConfig;
