module.exports = {
  name: 'seller-web-app',
  remotes: ['communication-web-app', 'commerce-web-app'],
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
