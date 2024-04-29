const moduleFederationConfig = {
  name: 'comms-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    return { ...libraryConfig, eager: true, singleton: false };
  },
};

module.exports = moduleFederationConfig;
