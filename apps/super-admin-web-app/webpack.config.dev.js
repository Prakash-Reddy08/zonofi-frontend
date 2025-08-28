const { composePlugins, withNx } = require('@nx/webpack');
const { withModuleFederation } = require('@nx/module-federation/webpack');
const { withReact } = require('@nx/react');
const { applyDevConfig } = require('../../tools/webpack/webpack.common.dev');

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

    return applyDevConfig(config, 'super-admin');
  }
);
