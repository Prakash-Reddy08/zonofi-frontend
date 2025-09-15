const { applyCommonConfig, createBabelRule } = require('./webpack.common');

/**
 * Development webpack configuration
 * @param {Object} config - Base webpack config
 * @param {string} appName - Name of the app for logging
 * @param {Object} customOptions - App-specific overrides
 * @returns {Object} Modified webpack config
 */

function applyDevConfig(config, appName, customOptions = {}) {
  // Apply base common configuration
  config = applyCommonConfig(config, `dev - ${appName}`, customOptions);

  // Development-specific watch options
  config.watchOptions = {
    aggregateTimeout: 300,
    poll: 1000,
    ignored: /node_modules/,
  };

  // Add development-specific rules
  if (customOptions.alias) {
    customOptions.babel.alias = customOptions.alias;
  }

  config.module.rules.push({
    test: /\.(ttf|otf)$/i,
    type: 'asset/resource',
    generator: {
      filename: 'static/media/[path][name][ext]',
    },
  });
  // Remove Nx’s babel-loader rule
  config.module.rules = config.module.rules.filter(
    (rule) => !(rule.loader && rule.loader.includes('babel-loader'))
  );
  config.module.rules.push(createBabelRule(customOptions.babel)); // Development babel rule

  return config;
}

module.exports = {
  applyDevConfig,
};
