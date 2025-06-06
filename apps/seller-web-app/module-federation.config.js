const remotes = require('./remotes-map.json');

console.log({ remotes });

module.exports = {
  name: 'seller-web-app',
  remotes: Object.entries(remotes),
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
