import webpack from 'webpack';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function applyCommonConfig(config, appName, customOptions = {}) {
  console.log(`using webpack - ${appName}`);

  config.resolve.alias = {
    'react-native$': 'react-native-web',
    'react-native-linear-gradient': 'react-native-web-linear-gradient',
    'react-native-localization': 'react-localization',
    'react-native-maps': 'react-native-web-maps',
    'victory-native': 'victory',
    ...(customOptions.aliases || {}),
  };

  config.resolve.extensions.unshift('.web.js', '.ts', '.tsx');
  config.resolve.mainFields = ['browser', 'module', 'main'];

  config.plugins.push(
    new webpack.DefinePlugin({
      __DEV__: process.env.NODE_ENV !== 'production',
      ...customOptions.defines,
    })
  );

  if (customOptions.plugins) config.plugins.push(...customOptions.plugins);
  if (customOptions.experiments) config.experiments = customOptions.experiments;
  if (customOptions.externalsType)
    config.externalsType = customOptions.externalsType;
  if (customOptions.outputEnvironment || customOptions.outputFilename) {
    config.output = config.output || {};
    config.output.environment = customOptions.outputEnvironment;
    config.output.filename = customOptions.outputFilename;
  }

  // Optional production plugins
  if (customOptions.enableBundleAnalyzer) {
    config.plugins.push(
      new BundleAnalyzerPlugin({
        analyzerMode: 'server',
        analyzerPort: 8888,
        openAnalyzer: customOptions.openAnalyzer || false,
      })
    );
  }

  return config;
}

export function createBabelRule(customBabelOptions = {}) {
  return {
    test: /\.(js|jsx|ts|tsx)$/,
    exclude: (content) =>
      /node_modules/.test(content) &&
      !/\/react-native-keyboard-aware-scroll-view\//.test(content) &&
      !/\/react-native-vector-icons\//.test(content) &&
      !/\/react-native-shimmer-placeholder\//.test(content) &&
      !/\/react-native-countdown-component\//.test(content) &&
      !/\/react-native-confirmation-code-field\//.test(content) &&
      !/\/react-native-blob-util\//.test(content) &&
      !/\/react-native-easy-icon\//.test(content) &&
      !/\/@react-native\/assets-registry\//.test(content),
    use: [
      {
        loader: 'thread-loader',
        options: {
          workers: os.cpus().length,
          workerParallelJobs: 2000,
          poolRespawn: false,
          poolTimeout: 4000,
          poolParallelJobs: 200,
          workerNodeArgs: ['--max-old-space-size=16384'],
        },
      },
      {
        loader: 'babel-loader',
        options: {
          cacheDirectory: true,
          babelrc: false,
          configFile: path.resolve(__dirname, '../../babel.config.js'), // always root config
          plugins: customBabelOptions?.plugins ?? [],
        },
      },
    ],
  };
}
