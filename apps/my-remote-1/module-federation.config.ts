import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'my-remote-1',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    if (libraryName === 'lodash') {
      return {
        ...libraryConfig,
        singleton: true,
      };
    }
    return { ...libraryConfig };
  },
};

export default config;
