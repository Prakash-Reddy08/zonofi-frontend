const { composePlugins, withNx } = require('@nx/webpack');

const moduleFederationConfig = require('./module-federation.config');

const withModuleFederation = require('@nx/react/module-federation');

// Nx plugins for webpack.

module.exports = composePlugins(
  withNx(),

  async (config, { options, context }) => {
    const fromModuleFederation = await withModuleFederation({
      ...moduleFederationConfig,
    });

    config = fromModuleFederation(config, { options, context });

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
            !/\/react-native-easy-icon\//.test(content) &&
            !/\/react-native-community\//.test(content)
          );
        },

        use: {
          loader: require.resolve('babel-loader'),

          options: {
            presets: [
              [
                '@nx/react/babel',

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

              ['@babel/plugin-proposal-export-default-from', { loose: true }],

              ['@babel/plugin-transform-private-methods', { loose: false }],

              [
                '@babel/plugin-transform-private-property-in-object',

                { loose: false },
              ],

              ['@babel/plugin-transform-class-properties', { loose: false }],

              ['@babel/plugin-proposal-class-properties'],

              ['@babel/plugin-proposal-export-namespace-from'],

              ['react-native-reanimated/plugin'],
            ],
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
            use: [
              {
                loader: 'thread-loader',
                options: {
                  // Number of worker threads to use, default is the number of CPU cores
                  workers: 12,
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
                      '@nrwl/react/babel',
                      {
                        runtime: 'automatic',
                        useBuiltIns: 'usage',
                        loose: true,
                        decorators: {
                          decoratorsBeforeExport: true,
                          legacy: false
                        },
                        classProperties: {
                          loose: false
                        }
                      },
                    ],
                    [
                      '@babel/preset-env',
                      {
                        useBuiltIns: 'entry',
                        loose: true,
                        shippedProposals: true,
                        corejs: 3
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
                    ['@babel/plugin-proposal-private-methods',
                      { loose: true }
                    ],
                    [
                      '@babel/plugin-proposal-private-property-in-object',
                      { loose: true },
                    ],
                    [
                      '@babel/plugin-proposal-class-properties',
                      { loose: true },
                    ],
                    ['@babel/plugin-transform-react-jsx', { loose: true }],
                    [
                      '@babel/plugin-proposal-export-default-from',
                      { loose: true },
                    ],
                  ],
                },
              },
            ]
          }
        );
      }
    );

    config.resolve.mainFields = ['browser', 'module', 'main'];

    return config;
  }
);
