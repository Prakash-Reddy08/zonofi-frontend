const { composePlugins, withNx } = require('@nx/webpack');
const { withReact } = require('@nx/react');
const { withModuleFederation } = require('@nx/module-federation/webpack');
const HtmlReplacementPlugin = require('./webpack-html-replacement');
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

    const gtmContainerId = process.env.GTM_CONTAINER_ID;

    return applyProdConfig(config, 'seller', {
      aliases: {
        'pdfjs-dist/build/pdf.worker.min.js': require.resolve(
          'pdfjs-dist/build/pdf.worker.min.js'
        ),
      },
      defines: {
        'process.env.GTM_CONTAINER_ID': JSON.stringify(gtmContainerId),
      },
      plugins: [new HtmlReplacementPlugin({ gtmContainerId })],
      experiments: { outputModule: true },
      externalsType: 'import',
      outputEnvironment: { module: true, dynamicImport: true },
    });
  }
);
