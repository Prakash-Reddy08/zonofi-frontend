import { composePlugins, withNx } from '@nx/webpack';
import { withReact } from '@nx/react';
import { applyDevConfig } from '../../tools/webpack/webpack.common.dev';
import { Configuration } from 'webpack';

export default composePlugins(
  withNx(),
  // @ts-ignore
  withReact(),
  async (
    config: Configuration,
    { options, context }: { options: any; context: any }
  ) => {
    return applyDevConfig(config, 'zono-money', {
      experiments: { outputModule: true },
      externalsType: 'import',
      output: {
        ...config.output,
        environment: { module: true, dynamicImport: true },
        filename: '[name].[contenthash].js',
      },
    });
  }
);
