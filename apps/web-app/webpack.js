const getWebpackConfig = require('@nrwl/react/plugins/webpack');

function getCustomWebpackConfig(webpackConfig) {
  const config = getWebpackConfig(webpackConfig);
  const isProduction = webpackConfig.mode === 'production';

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
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: function (content) {
          return (
            /node_modules/.test(content) &&
            !/\/react-native-paper\//.test(content) &&
            !/\/react-native-otp-input\//.test(content) &&
            !/\/react-native-countdown-component\//.test(content) &&
            !/\/react-native-confirmation-code-field\//.test(content) &&
            !/\/react-native-shimmer-placeholder\//.test(content) &&
            !/\/react-native-pg-react-native-sdk\//.test(content) &&
            !/\/react-native-keyboard-aware-scroll-view\//.test(content) &&
            !/\/react-native-animatable\//.test(content) &&
            !/\/react-native-vector-icons\//.test(content) &&
            !/\/react-native-reanimated\//.test(content) &&
            !/\/react-native-parallax-header\//.test(content) &&
            !/\/react-native-floating-action\//.test(content) &&
            !/\/react-native-parsed-text\//.test(content) &&
            !/\/react-native-gifted-chat\//.test(content) &&
            !/\/react-native-blob-util\//.test(content) &&
            !/\/react-native-lightbox-v2\//.test(content) &&
            !/\/react-native-easy-icon\//.test(content)
          );
        },
        use: {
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
              ['@babel/plugin-proposal-private-methods', { loose: true }],
              [
                '@babel/plugin-proposal-private-property-in-object',
                { loose: true },
              ],
              ['@babel/plugin-proposal-class-properties', { loose: true }],
              ['@babel/plugin-transform-react-jsx', { loose: true }],
              ['@babel/plugin-proposal-export-default-from', { loose: true }],
            ],
          },
        },
      }
    );
  }

  return config;
}

module.exports = getCustomWebpackConfig;
