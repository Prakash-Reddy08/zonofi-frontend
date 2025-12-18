import { composePlugins, withNx } from '@nx/webpack';
import { withReact } from '@nx/react';
import { withModuleFederation } from '@nx/module-federation/webpack';
import { applyDevConfig } from '../../tools/webpack/webpack.common.dev';
import type { Configuration } from 'webpack';
import moduleFederationConfig from './module-federation.config';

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

    config = applyDevConfig(config, 'seller', {
      aliases: {
        'pdfjs-dist/build/pdf.worker.min.js': require.resolve(
          'pdfjs-dist/build/pdf.worker.min.js'
        ),
      },
      defines: {
        'process.env.GTM_CONTAINER_ID': JSON.stringify(gtmContainerId),
      },
    });

    console.log('config: ', config);

    return config;
  }
);
