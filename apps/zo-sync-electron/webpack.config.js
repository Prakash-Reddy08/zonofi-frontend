const { composePlugins, withNx } = require('@nx/webpack');
const nodeExternals = require('webpack-node-externals');
const webpack = require('webpack');

// Nx plugins for webpack.
module.exports = composePlugins(withNx(), (config) => {
  // Resolve extensions for TypeScript and React files
  config.resolve.extensions.push('.ts', '.tsx', '.js', '.jsx');

  config.externals = [nodeExternals()];

  config.plugins.push(
    new webpack.DefinePlugin({
      __BUILD_VERSION__: JSON.stringify(require('../../package.json').version),
    })
  );

  return config;
});
