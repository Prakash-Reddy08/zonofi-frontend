module.exports = {
  name: 'super-admin-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  // additionalShared: {
  //   // ...deps,
  //   react: { singleton: true, eager: true },
  // },
};
