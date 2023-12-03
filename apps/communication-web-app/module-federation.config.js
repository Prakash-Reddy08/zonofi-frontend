module.exports = {
  name: 'communication-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    return { ...libraryConfig, eager: true };
  },
};
