const remotes = require('./remotes-map.json');

module.exports = {
  name: 'seller-web-app',
  remotes: Object.entries(remotes),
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
