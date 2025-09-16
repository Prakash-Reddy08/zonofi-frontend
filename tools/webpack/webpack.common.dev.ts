import type { Configuration, RuleSetRule } from 'webpack';
import {
  applyCommonConfig,
  createBabelRule,
  CustomWebpackOptions,
} from './webpack.common';

/**
 * Development webpack configuration
 * @param config - Base webpack config
 * @param appName - Name of the app for logging
 * @param customOptions - App-specific overrides
 * @returns Modified webpack config
 */
export function applyDevConfig(
  config: Configuration,
  appName: string,
  customOptions: CustomWebpackOptions = {}
): Configuration {
  // Apply base common configuration
  config = applyCommonConfig(config, `dev - ${appName}`, customOptions);

  // Development-specific watch options
  config.watchOptions = {
    aggregateTimeout: 400, // Increase timeout
    poll: false,
    ignored: [
      '**/node_modules/**', // All node_modules (nested too)
      '**/dist/**', // Build output
      '**/build/**', // Build output
      '**/.git/**', // Git files
      '**/coverage/**', // Test coverage
      '**/*.log', // Log files
      '**/.DS_Store', // macOS files
      '**/Thumbs.db', // Windows files
      '**/.nx/cache/**', // Nx cache
    ],
  };
  // Add development-specific rules
  if (customOptions.aliases) {
    if (!customOptions.babel) {
      customOptions.babel = {};
    }
    customOptions.babel.alias = customOptions.aliases;
  }

  config.module = config.module || { rules: [] };
  config.module.rules = config.module.rules || [];
  config.module.rules.push({
    test: /\.(ttf|otf)$/i,
    type: 'asset/resource',
    generator: {
      filename: 'static/media/[path][name][ext]',
    },
  } as RuleSetRule);

  // Remove Nx’s babel-loader rule
  config.module.rules = config.module.rules.filter(
    (rule: any) =>
      !(
        rule.loader &&
        typeof rule.loader === 'string' &&
        rule.loader.includes('babel-loader')
      )
  );

  // Add custom Babel rule
  config.module.rules.push(createBabelRule(customOptions.babel));

  return config;
}
