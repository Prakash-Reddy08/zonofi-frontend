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

    config = applyDevConfig(config, 'turnover-schemes');

    return config;
  }
);
