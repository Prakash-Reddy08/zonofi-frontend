module.exports = {
  name: 'seller-web-app',
  remotes: ['communication-web-app', 'commerce-web-app'],
  shared: (libraryName, libraryConfig) => {
    if (libraryName === 'react-native') {
      return {
        // ...libraryConfig,
        requiredVersion: '0.70.5',
        strictVersion: true,
        singleton: true,
        eager: true,
      };
    } else {
      return {
        ...libraryConfig,
        eager: true,
      };
    }
  },
  //   additionalShared: ['react'],
  //   shared: ['react'],
  //   shared: {
  //     react: {
  //       eager: true,
  //     },
  //   },
};
