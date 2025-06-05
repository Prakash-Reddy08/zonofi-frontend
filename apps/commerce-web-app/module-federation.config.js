module.exports = {
  name: 'commerce-web-app',
  library: { type: 'global', name: 'commerce-web-app' },
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    if (
      libraryName === '@zonofi/seller-rtk-store' ||
      libraryName === '@zonofi/shared'
    ) {
      return { ...libraryConfig, eager: false, singleton: false };
    }

    return { ...libraryConfig, singleton: false };
  },
};
