const shared = (arg1, arg2) => arg2;
module.exports = {
  name: 'communication-web-app-old',
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: shared('react', { eager: true }),
  //   shared: ['react'],
  //   shared: {
  //     react: {
  //       eager: true,
  //     },
  //   },
};
