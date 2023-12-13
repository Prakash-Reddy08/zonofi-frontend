/**
 * @type {import('@nrwl/react/module-federation').ModuleFederationConfig}
 **/
const shared = (arg1, arg2) => arg2;

const moduleFederationConfig = {
  name: 'communication-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: shared('react', { eager: true }),
};

module.exports = moduleFederationConfig;
