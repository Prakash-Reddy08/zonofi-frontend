import { composePlugins, withNx } from '@nx/webpack';
import { withReact } from '@nx/react';
import { withModuleFederation } from '@nx/react/module-federation';

const BundleAnalyzerPlugin =
  require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

import baseConfig from './module-federation.config';

const mfConfig = {
  ...baseConfig,
};

const withBundleAnalyzer = (config: any, context: any) => {
  // config.externals.push('lodash');

  console.log('config.externals: ', config.externals);

  config.plugins.push(
    new BundleAnalyzerPlugin({
      analyzerMode: 'static',
      openAnalyzer: true,
      reportFilename: 'bundle-report.html',
    })
  );
  return config;
};

// Nx plugins for webpack to build config object from Nx options and context.
export default composePlugins(
  withNx(),
  withReact(),
  async (config, { options, context }) => {
    const fromModuleFederation = await withModuleFederation({
      ...mfConfig,
    });

    return fromModuleFederation(config, { options, context });
  },
  withBundleAnalyzer
);
