module.exports = {
  name: 'commerce-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
    './OrderDetails':
      './src/app/screens/order-stack/order-details-screen/OrderDetailsScreen.tsx',
  },
  shared: (libraryName, libraryConfig) => {
    if (['@zonofi/shared'].includes(libraryName)) {
      return { ...libraryConfig, eager: true };
    } else if (
      libraryName === 'react-native' ||
      libraryName === 'react-native-paper'
    ) {
      return {
        ...libraryConfig,
        singleton: true,
        strictVersion: true,
      };
    } else {
      return { ...libraryConfig, eager: true };
    }
  },
};
