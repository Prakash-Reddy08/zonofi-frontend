const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { withModuleFederation } = require('@nx/module-federation/webpack');
const { applyProdConfig } = require('../../tools/webpack/webpack.common.prod');

const moduleFederationConfig = require('./module-federation.config');

module.exports = composePlugins(
  withNx(),
  withReact(),
  async (config, { options, context }) => {
    const fromModuleFederation = await withModuleFederation(
      { ...moduleFederationConfig },
      { dts: false }
    );

    config = fromModuleFederation(config, { options, context });

    return applyProdConfig(config, 'super-admin');
  }
);
