import { Configuration } from 'webpack';
import { applyCommonConfig, CustomWebpackOptions } from './webpack.common';

export function applyDevConfig(
  config: Configuration,
  appName: string,
  customOptions: CustomWebpackOptions = {}
): Configuration {
  // IMPORTANT: Remove conflicting Nx rules BEFORE applying common config
  config.module = config.module || { rules: [] };
  config.module.rules = config.module.rules || [];

  config.module.rules = config.module.rules.filter(
    (rule: any) =>
      !(
        // Remove babel-loader rules
        (
          (rule.loader &&
            typeof rule.loader === 'string' &&
            rule.loader.includes('babel-loader')) ||
          // Remove SVG rules
          (rule.test && rule.test.toString().includes('svg'))
        )
      )
  );

  // Development specific configurations
  config.mode = 'development';
  config.devtool = 'eval-cheap-module-source-map';
  config.optimization = {
    minimize: false,
    concatenateModules: false,
    moduleIds: 'named',
    runtimeChunk: false,
    splitChunks: false,
    emitOnErrors: true,
  };

  // NOW apply base common configuration (which adds custom SVG, fonts, and babel rules)
  config = applyCommonConfig(config, `dev - ${appName}`, true, customOptions);

  // Development-specific watch options
  config.watchOptions = {
    aggregateTimeout: 400,
    poll: false,
    ignored: [
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/.git/**',
      '**/coverage/**',
      '**/*.log',
      '**/.DS_Store',
      '**/Thumbs.db',
      '**/.nx/cache/**',
    ],
  };

  // Add development-specific rules
  if (customOptions.aliases) {
    if (!customOptions.babel) {
      customOptions.babel = {};
    }
    customOptions.babel.alias = customOptions.aliases;
  }

  return config;
}
