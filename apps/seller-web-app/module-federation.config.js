module.exports = {
  name: 'seller-web-app',
  remotes: [
    // 'communication-web-app',
    // 'commerce-web-app',
    'super-admin-web-app',
    'support-web-app',
  ],
  shared: (libraryName, libraryConfig) => {
    if (
      [
        'react',
        'react-router-dom',
        'react-native-paper',
        'react-native',
        '@react-navigation',
        '@react-navigation/native-stack',
        '@react-navigation/native',
        '@react-navigation/stack',
        'react-native-responsive-screen',
        '@react-navigation/elements',
        'react-native-safe-area-context',
        'react-native-extended-stylesheet',
        'react-native-easy-icon',
        'react-native-masked-text',
        'react-native-config',
        '@zonofi/seller-rtk-store',
        '@zonofi/shared',
        '@reduxjs/toolkit',
        'redux',
        'reselect',
        'redux-thunk',
        'axios',
        '@zonofi/seller-utilities',
        'lodash',
        'moment',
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
