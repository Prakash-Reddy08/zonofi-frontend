module.exports = {
  name: 'commerce-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
    './OrderDetails':
      './src/app/screens/order-stack/order-details-screen/OrderDetailsScreen.tsx',
  },
};
