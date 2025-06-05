module.exports = {
  name: 'seller-web-app',
  remotes: [
    ['commerce-web-app', 'http://localhost:4201/remoteEntry.js'],
    ['comms-web-app', 'http://localhost:4202/remoteEntry.js'],
    ['super-admin-web-app', 'http://localhost:4203/remoteEntry.js'],
    ['support-web-app', 'http://localhost:4204/remoteEntry.js'],
  ],
  shared: (libraryName, libraryConfig) => {
    return {
      ...libraryConfig,
      singleton: false,
      eager: true,
    };
  },
};

// default
// singleton: true
// eager: true
