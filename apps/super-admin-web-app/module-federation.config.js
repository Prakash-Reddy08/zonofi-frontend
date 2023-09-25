const deps = require('./../../../../../package.json').dependencies;

module.exports = {
  name: 'super-admin-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: {
    ...deps,
    react: { singleton: true, requiredVersion: deps.react },
    'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
  },
};
