const getWebpackConfig = require('@nrwl/react/plugins/webpack');

function getCustomWebpackConfig(webpackConfig) {
  const config = getWebpackConfig(webpackConfig);
  const isProduction = webpackConfig.mode === 'production';

  if (!isProduction || isProduction) {
    config.resolve.alias = {
      'react-native': 'react-native-web',
      'react-native-linear-gradient': 'react-native-web-linear-gradient',
      'react-native-localization': 'react-localization',
    };

    config.resolve.extensions.unshift('.web.js');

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
        test: /\.(js|jsx|ts)$/,
        exclude: function (content) {
          return (
            /node_modules/.test(content) &&
            !/\/react-native-paper\//.test(content) &&
            !/\/react-native-vector-icons\//.test(content) &&
            !/\/react-native-otp-input\//.test(content) &&
            !/\/react-native-countdown-component\//.test(content) &&
            !/\/react-native-confirmation-code-field\//.test(content) &&
            !/\/react-native-shimmer-placeholder\//.test(content) &&
            !/\/react-native-pg-react-native-sdk\//.test(content) && 
            !/\/react-native-blob-util\//.test(content)
          );
        },
        include: function (content) {
          return !/\/react-native-reanimated\//.test(content);
        },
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
      }
    );
  }

  return config;
}

module.exports = getCustomWebpackConfig;
