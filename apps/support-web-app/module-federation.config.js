/**
 * @type {import('@nrwl/react/module-federation').ModuleFederationConfig}
 **/
const shared = (arg1, arg2) => arg2;

const moduleFederationConfig = {
  name: 'support-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  // shared: shared('react', { eager: true }),
  shared: (libraryName, libraryConfig) => {
    if (['@zonofi/shared'].includes(libraryName)) {
      return { ...libraryConfig, eager: true };
    } else {
      return { ...libraryConfig, eager: true };
    }
  },
};

module.exports = moduleFederationConfig;
