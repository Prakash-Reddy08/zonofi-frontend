// const remotes = require('./remotes-map.json');

const remotes = [
  'commerce-web-app',
  'comms-web-app',
  'super-admin-web-app',
  'support-web-app',
  'chat-simulator-app',
];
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
