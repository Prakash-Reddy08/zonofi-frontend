module.exports = {
  name: 'chat-simulator-app',
  library: { type: 'global', name: 'chat-simulator-app' },
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    if (libraryName === '@zonofi/seller-rtk-store') {
      return { ...libraryConfig, eager: false, singleton: false };
    }

    return { ...libraryConfig, singleton: false };
  },
};
