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
  // Disable chunking
  config.optimization = {
    ...config.optimization,
    splitChunks: false,
    runtimeChunk: false,
  };

  // Add bundle analyzer
  config.plugins.push(
    new BundleAnalyzerPlugin({
      analyzerMode: 'static',
      openAnalyzer: true,
      reportFilename: 'bundle-report.html',
    })
  );

  return config;
};

// Export the composed config
export default composePlugins(
  withNx(),
  withReact(),
  withModuleFederation(mfConfig),
  withBundleAnalyzer
);
