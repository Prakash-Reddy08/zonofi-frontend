import { composePlugins, withNx } from '@nx/webpack';
import { withReact } from '@nx/react';
import { withModuleFederation } from '@nx/module-federation/webpack';
import { applyDevConfig } from '../../tools/webpack/webpack.common.dev';
import type { Configuration } from 'webpack';
import moduleFederationConfig from './module-federation.config';
// const HtmlReplacementPlugin = require('./webpack-html-replacement');

export default composePlugins(
  withNx(),
  // @ts-ignore
  withReact(),
  async (
    config: Configuration,
    { options, context }: { options: any; context: any }
  ) => {
    const fromModuleFederation = await withModuleFederation(
      { ...moduleFederationConfig },
      { dts: false }
    );

    config = fromModuleFederation(config, { options, context });

    const gtmContainerId = process.env.GTM_CONTAINER_ID;

    let x = applyDevConfig(config, 'seller', {
      aliases: {
        'pdfjs-dist/build/pdf.worker.min.js': require.resolve(
          'pdfjs-dist/build/pdf.worker.min.js'
        ),
      },
      defines: {
        'process.env.GTM_CONTAINER_ID': JSON.stringify(gtmContainerId),
      },
      // plugins: [new HtmlReplacementPlugin({ gtmContainerId })],
      // experiments: { outputModule: true },
      // externalsType: 'import',
      // outputEnvironment: { module: true, dynamicImport: true },
      // output: { publicPath: 'auto' },
    });

    console.log('config: ', x);

    return x;
  }
);
