const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const webpack = require('webpack');

// Nx plugins for webpack.
module.exports = composePlugins(withNx(), withReact(), (config, context) => {
  const isDevelopment = context.configuration === 'development'; // Update the webpack config as needed here.
  // e.g. `config.plugins.push(new MyPlugin())`

  config.resolve.alias = {
    'react-native$': 'react-native-web',
    'react-native-linear-gradient': 'react-native-web-linear-gradient',
    'react-native-localization': 'react-localization',
    'react-native-maps': 'react-native-web-maps',
    'victory-native': 'victory',
  };

  // Add polyfill fallbacks
  config.resolve.fallback = {
    ...config.resolve.fallback,
    stream: require.resolve('stream-browserify'),
    timers: require.resolve('timers-browserify'),
  };

  config.resolve.extensions.unshift('.web.js');
  config.resolve.extensions.unshift('.ts');
  config.resolve.extensions.unshift('.tsx');

  config.experiments = { outputModule: false };
  config.output.module = false;
  config.externalsType = 'import';
  config.output.environment = { module: true, dynamicImport: true };

  config.plugins.push(
    new HtmlWebpackPlugin({
      // Other options...
      base: false, // Disable the <base> tag
      scriptLoading: 'module',
      inject: 'body',
      template: 'src/index.html',
      // title: 'ZoSync',
    })
  );

  const envObject = Object.keys(process.env)
    .filter((k) => k !== 'NX_MF_DEV_REMOTES')
    .reduce((acc, key) => {
      if (typeof key === 'string') {
        acc[key] = process.env[key] ?? '';
      }
      return acc;
    }, {});

  config.plugins.push(
    new webpack.DefinePlugin({
      __DEV__: isDevelopment,
      ...Object.keys(envObject).reduce((acc, key) => {
        acc[`process.env.${key}`] = JSON.stringify(envObject[key]);
        return acc;
      }, {}),
      __RUNTIME_CONFIG__: JSON.stringify(envObject),
    })
  );

  config.module.rules.push(
    {
      test: /\.(ttf|otf)$/i,
      type: 'asset/resource',
      generator: {
        filename: 'static/media/[path][name][ext]',
      },
    },
    {
      test: /\.(js|jsx|ts|tsx)$/,
      exclude: function (content) {
        return (
          /node_modules/.test(content) &&
          !/\/react-native-keyboard-aware-scroll-view\//.test(content) &&
          !/\/react-native-animatable\//.test(content) &&
          !/\/react-native-vector-icons\//.test(content) &&
          !/\/react-native-shimmer-placeholder\//.test(content) &&
          !/\/react-native-countdown-component\//.test(content) &&
          !/\/react-native-confirmation-code-field\//.test(content) &&
          !/\/react-native-blob-util\//.test(content) &&
          !/\/react-native-lightbox-v2\//.test(content) &&
          !/\/react-native-easy-icon\//.test(content)
        );
      },
      // include: function (content) {
      //   return (
      //     // !/\/react-native-easy-icon\//.test(content)
      //   );
      // },
      use: [
        {
          loader: 'thread-loader',
          options: {
            // Number of worker threads to use, default is the number of CPU cores
            workers: require('os').cpus.length,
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
                '@nx/react/babel',
                {
                  runtime: 'automatic',
                  importSource: 'react',
                  useBuiltIns: 'usage',
                  decorators: {
                    decoratorsBeforeExport: true,
                    legacy: false,
                  },
                  loose: false,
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
              ['react-native-web'],
              ['@babel/plugin-proposal-private-methods', { loose: true }],
              [
                '@babel/plugin-proposal-private-property-in-object',
                { loose: true },
              ],
              ['@babel/plugin-proposal-class-properties', { loose: true }],
              ['@babel/plugin-transform-react-jsx', { loose: true }],
              ['@babel/plugin-proposal-export-default-from', { loose: true }],
              ['@babel/plugin-transform-private-methods', { loose: false }],
            ],
          },
        },
      ],
    }
  );

  if (config && config?.plugins?.[4]) {
    config.plugins?.splice(4, 1);
  }

  return config;
});
