module.exports = {
  name: 'communication-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    if (libraryName === 'react-native') {
      return {
        // ...libraryConfig,
        requiredVersion: '0.70.5',
        strictVersion: true,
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
  // shared: shared('react', { eager: true }),
  //   shared: ['react'],
  //   shared: {
  //     react: {
  //       eager: true,
  //     },
  //   },
};
