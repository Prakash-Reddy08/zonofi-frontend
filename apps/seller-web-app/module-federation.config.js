module.exports = {
  name: 'seller-web-app',
  remotes: ['communication-web-app', 'commerce-web-app'],
  shared: (libraryName, libraryConfig) => {
    if (
      [
        'react',
        'react-native-paper',
        'react-native',
        'prop-types',
        'react-native-extended-stylesheet',
        '@react-navigation/native',
        '@react-navigation/devtools',
        'moment-timezone',
        'react-router-dom',
        '@react-native-async-storage',
        'react-iframe-comm',
        // 'lodash',
        'react-redux',
        '@reduxjs/toolkit',
        'react-native-gesture-handler',
        'react-native-web-hover',
        'react-joyride/react-joyride',
        'react-native-safe-area-context',
        'reselect/reselect',
        '@react-google-maps/api',

        '@zonofi/shared',
        '@zonofi/seller-utilities',
        '@zonofi/seller-rtk-store',
        '@zonofi/seller-auth-stack',
        '@zonofi/seller-components',
        '@zonofi/seller-design-system',
        '@zonofi/commerce-masters-stack',
        '@zonofi/seller-onboarding-stack',
        '@zonofi/seller-styles',
      ].includes(libraryName)
    ) {
      return { ...libraryConfig, eager: true };
    } else {
      return { ...libraryConfig, eager: false };
    }
  },
  //   additionalShared: ['react'],
  //   shared: ['react'],
  //   shared: {
  //     react: {
  //       eager: true,
  //     },
  //   },
};
