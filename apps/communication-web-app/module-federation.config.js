module.exports = {
  name: 'communication-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    if (libraryName === 'react-native') {
      return {
        requiredVersion: '0.71.7',
        strictVersion: false,
        singleton: false,
        eager: true,
      };
    } else {
      return {
        ...libraryConfig,
        eager: true,
      };
    }
  },
};
