import { ModuleFederationConfig } from '@nx/module-federation';
import { mfShared } from '../../tools/mf-shared';

const config: ModuleFederationConfig = {
  name: 'super_admin',
  library: { type: 'var', name: 'super_admin' },
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  // shared: mfShared,
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
