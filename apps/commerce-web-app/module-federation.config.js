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
        // ...libraryConfig,
        requiredVersion: '0.70.5',
        strictVersion: true,
        singleton: true,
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
