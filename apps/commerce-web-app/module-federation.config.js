module.exports = {
  name: 'commerce-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
    './OrderDetails':
      './src/app/screens/order-stack/order-details-screen/OrderDetailsScreen.tsx',
  },
  shared: (libraryName, libraryConfig) => {
    if (libraryName === 'react-native') {
      return {
        requiredVersion: '0.71.7',
        strictVersion: false,
        singleton: false,
        eager: true,
      };
    } else {
      return {
        ...libraryConfig,
        eager: true,
      };
    }
  },
};
