module.exports = {
  name: 'seller-web-app',
  remotes: [
    // 'commerce-web-app',
    // 'communication-web-app',
    // 'super-admin-web-app',
    // 'support-web-app',
  ],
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
      return { ...libraryConfig, eager: true, requiredVersion: false };
    } else {
      return { ...libraryConfig, eager: true, requiredVersion: false };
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
