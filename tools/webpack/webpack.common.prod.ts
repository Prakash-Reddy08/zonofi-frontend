import webpack, { Configuration, IgnorePlugin } from 'webpack';
import TerserPlugin from 'terser-webpack-plugin';
import LodashModuleReplacementPlugin from 'lodash-webpack-plugin';
import WebpackObfuscator from 'webpack-obfuscator';
import {
  applyCommonConfig,
  createBabelRule,
  CustomWebpackOptions,
} from './webpack.common';

/**
 * Production webpack configuration
 */
export function applyProdConfig(
  config: Configuration,
  appName: string,
  customOptions: CustomWebpackOptions = {}
): Configuration {
  // Apply base common configuration
  config = applyCommonConfig(
    config,
    `prod webpack - ${appName}`,
    customOptions
  );

  // Production-specific resolve alias (no $ suffix)
  config.resolve = config.resolve || {};

  // Ignore moment.js locales
  config.plugins = config.plugins || [];
  config.plugins.push(
    new IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/,
    })
  );

  // Lodash optimization
  if (customOptions.enableLodashOptimization) {
    config.plugins.push(
      new LodashModuleReplacementPlugin({
        collections: true,
        paths: true,
      })
    );
  }

  // Code obfuscation
  if (customOptions.enableObfuscation) {
    config.plugins.push(
      new WebpackObfuscator({
        disableConsoleOutput: true,
        stringArray: true,
        stringArrayIndexShift: true,
        stringArrayRotate: true,
        stringArrayShuffle: true,
        unicodeEscapeSequence: true,
        ...customOptions.obfuscationOptions,
      })
    );
  }

  // Production optimization
  config.optimization = config.optimization || {};
  config.optimization.minimize = customOptions.optimization?.minimize ?? false;

  if (customOptions.enableTerser) {
    config.optimization.minimizer = [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: true,
            ...(customOptions.terserOptions?.compress ?? {}),
          },
          ...customOptions.terserOptions,
        },
      }),
    ];
  }

  // Add rules for fonts
  config.module = config.module || { rules: [] };
  config.module.rules = config.module.rules || [];
  config.module.rules.push({
    test: /\.(ttf|otf)$/i,
    loader: require.resolve('file-loader'),
    options: {
      esModule: false,
      name: 'static/media/[path][name].[ext]',
    },
  });

  // Babel plugins
  customOptions.babel = customOptions.babel || {};
  customOptions.babel.plugins = [
    ...(Array.isArray(customOptions.babel.plugins)
      ? customOptions.babel.plugins
      : []),
    ['transform-remove-console'],
    [
      'babel-plugin-import',
      {
        libraryName: '@mui/material',
        libraryDirectory: '',
        camel2DashComponentName: false,
      },
      'core',
    ],
  ];

  // Remove Nx’s babel-loader rule
  config.module.rules = config.module.rules.filter(
    (rule: any) =>
      !(
        rule.loader &&
        typeof rule.loader === 'string' &&
        rule.loader.includes('babel-loader')
      )
  );

  // Add babel rule
  config.module.rules.push(createBabelRule(customOptions.babel));

  return config;
}
