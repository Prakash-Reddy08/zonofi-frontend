import { ModuleFederationConfig } from '@nx/module-federation';
import { mfSharedRemote } from '../../tools/mf-shared';

const config: ModuleFederationConfig = {
  name: 'turnover-schemes',
  library: { type: 'var', name: 'turnover-schemes' },
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: mfSharedRemote,
};

/**
 * Nx requires a default export of the config to allow correct resolution of the module federation graph.
 **/
export default config;
