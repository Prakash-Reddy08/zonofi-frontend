const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { applyDevConfig } = require('../../tools/webpack/webpack.common.dev');

module.exports = composePlugins(
  withNx(),
  withReact(),
  async (config, { options, context }) => {
    return applyDevConfig(config, 'zono-money', {
      experiments: { outputModule: true },
      externalsType: 'import',
      output: {
        environment: { module: true, dynamicImport: true },
        filename: '[name].[contenthash].js',
      },
      enableBundleAnalyzer: process.env.ANALYZE,
    });
  }
);
