const withModuleFederation = require('@nx/react/module-federation');

const federatedWebpack = withModuleFederation({
  name: 'communication-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    if (['@zonofi/shared'].includes(libraryName)) {
      return { ...libraryConfig, eager: true };
    } else if (
      libraryName === 'react-native' ||
      libraryName === 'react-native-paper'
    ) {
      return {
        ...libraryConfig,
        singleton: true,
        strictVersion: true,
      };
    } else {
      return { ...libraryConfig, eager: true };
    }
  },
  // additionalShared: {
  //   // ...deps,
  //   react: { singleton: true, eager: true },
  // },
});

module.exports = new Promise((resolve) => {
  federatedWebpack.then((fn) => {
    resolve((config) => {
      // const config = getWebpackConfig(webpackConfig);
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
            test: /\.(js|jsx|ts||tsx)$/,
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
                !/\/react-native-easy-icon\//.test(content) &&
                !/\/react-native-community\//.test(content)
              );
            },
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

      return fn(config);
    });
  });
});
