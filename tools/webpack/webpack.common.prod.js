const webpack = require('webpack');
const TerserPlugin = require('terser-webpack-plugin');
const LodashModuleReplacementPlugin = require('lodash-webpack-plugin');
const WebpackObfuscator = require('webpack-obfuscator');
const { applyCommonConfig, createBabelRule } = require('./webpack.common');
const CircularDependencyPlugin = require('circular-dependency-plugin');

/**
 * Production webpack configuration
 * @param {Object} config - Base webpack config
 * @param {string} appName - Name of the app for logging
 * @param {Object} customOptions - App-specific overrides
 * @param {boolean} customOptions.enableBundleAnalyzer - Enable bundle analyzer
 * @param {boolean} customOptions.enableLodashOptimization - Enable lodash optimization
 * @param {boolean} customOptions.enableObfuscation - Enable code obfuscation
 * @param {boolean} customOptions.enableTerser - Enable Terser minification
 * @param {Object} customOptions.optimization - Optimization overrides
 * @returns {Object} Modified webpack config
 */
function applyProdConfig(config, appName, customOptions = {}) {
  // Apply base common configuration
  config = applyCommonConfig(
    config,
    `prod webpack - ${appName}`,
    customOptions
  );

  // Production-specific resolve alias (no $ suffix)
  config.resolve.alias = {
    'react-native': 'react-native-web', // Note: no $ suffix in production
    'react-native-linear-gradient': 'react-native-web-linear-gradient',
    'react-native-localization': 'react-localization',
    'react-native-maps': 'react-native-web-maps',
    'victory-native': 'victory',
    // Allow apps to override or add aliases
    ...customOptions.aliases,
  };

  // Production-specific webpack experiments for module federation
  config.experiments = customOptions.experiments || { outputModule: true };
  config.externalsType = customOptions.externalsType || 'import';
  config.output = config.output || {};
  config.output.environment = customOptions.outputEnvironment || {
    module: true,
    dynamicImport: true,
  };

  // Common moment.js locale ignore plugin (bundle size optimization)
  config.plugins.push(
    new webpack.IgnorePlugin({
      resourceRegExp: /^\.\/locale$/,
      contextRegExp: /moment$/,
    })
  );

  if (customOptions.enableLodashOptimization) {
    config.plugins.push(
      new LodashModuleReplacementPlugin({
        collections: true,
        paths: true,
      })
    );
  }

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

  if (customOptions.verifyCircularDependency) {
    config.plugins.push(
      new CircularDependencyPlugin({
        // Exclude detection in node_modules
        exclude: /node_modules/,
        // Show warning or error
        failOnError: true, // ❌ fail the build on circular deps
        // Include warnings in webpack output
        onDetected({ module: webpackModuleRecord, paths, compilation }) {
          compilation.errors.push(
            new Error(`Circular dependency detected:\n${paths.join(' -> ')}`)
          );
        },
        cwd: process.cwd(),
      })
    );
  }

  // Production optimization settings
  config.optimization = config.optimization || {};
  config.optimization.minimize = customOptions.optimization?.minimize ?? false;

  if (customOptions.enableTerser) {
    config.optimization.minimizer = [
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: true,
            ...customOptions.terserOptions?.compress,
          },
          ...customOptions.terserOptions,
        },
      }),
    ];
  }

  // Add production-specific rules
  config.module.rules.push({
    test: /\.(ttf|otf)$/i,
    loader: require.resolve('file-loader'),
    options: {
      esModule: false,
      name: 'static/media/[path][name].[ext]',
    },
  });

  customOptions.babel = customOptions.babel || {};
  customOptions.babel.plugins = [
    ...(customOptions.babel.plugins ?? []),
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
    (rule) => !(rule.loader && rule.loader.includes('babel-loader'))
  );
  config.module.rules.push(createBabelRule(customOptions.babel));

  return config;
}

module.exports = {
  applyProdConfig,
};
