module.exports = {
  name: 'commerce-web-app',
  exposes: {
    './Module': './src/remote-entry.ts',
    './OrderDetails':
      './src/app/screens/order-stack/order-details-screen/OrderDetailsScreen.tsx',
    './SalesNavigator':
      './src/app/navigation/app-navigator/sales-navigator.tsx',
    './PrincipalNavigator':
     './src/app/navigation/app-navigator/principal-navigator.tsx',  
  },
  shared: (libraryName, libraryConfig) => {
    if (['@zonofi/shared'].includes(libraryName)) {
      return { ...libraryConfig, eager: true };
    } else {
      return { ...libraryConfig, eager: true };
    }
  },
};
