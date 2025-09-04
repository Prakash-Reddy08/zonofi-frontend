import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'super_admin',
  library: { type: 'var', name: 'super_admin' },
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    if (
      libraryName === '@zonofi/seller-rtk-store' ||
      libraryName === '@zonofi/shared'
    ) {
      return { ...libraryConfig, eager: false, singleton: false };
    }

    return { ...libraryConfig, singleton: false };
  },
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
