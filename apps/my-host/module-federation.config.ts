import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'my-host',
  remotes: ['my-remote-1'],
  shared: {
    lodash: {
      singleton: true,
      strictVersion: true,
      requiredVersion: '^4.17.0',
    },
  } as any,
};

export default config;
