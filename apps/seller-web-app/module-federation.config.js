module.exports = {
  name: 'seller-web-app',
  remotes: [
    'comms-web-app',
    'commerce-web-app',
    'super-admin-web-app',
    'support-web-app',
  ],
  shared: (libraryName, libraryConfig) => {
    return {
      ...libraryConfig,
      singleton: false,
    };
  },
};

// default
// singleton: true
// eager: true
