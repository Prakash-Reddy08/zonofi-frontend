module.exports = {
  name: 'seller-web-app',
  remotes: ['communication-web-app', 'commerce-web-app'],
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
        'query-string',
        '@react-navigation/elements',
        'react-native-safe-area-context',
        'react-native-extended-stylesheet',
        'react-native-easy-icon',
        'react-native-masked-text',
        'react-native-config',
        '@zonofi/seller-helpers',
        '@zonofi/seller-rtk-store',
        '@zonofi/seller-store',
        '@zonofi/shared',
        '@reduxjs/toolkit',
        'redux',
        'reselect',
        'redux-thunk',
        'axios',
        '@zonofi/seller-utilities',
        'lodash',
        'moment',
        '@zonofi/shared/data-context',
      ].includes(libraryName)
    ) {
      return { ...libraryConfig, eager: true };
    } else {
      return { ...libraryConfig, eager: true };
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
