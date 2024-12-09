module.exports = {
  displayName: 'zono-mobile-app',
  preset: 'react-native',
  resolver: '@nx/jest/plugins/resolver',
  moduleFileExtensions: ['ts', 'js', 'tsx', 'jsx'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '\\.svg$': '@nx/react-native/plugins/jest/svg-mock',
    '\\.(jpg|jpeg|png|json|gif|webp|ttf|woff|woff2)$': '<rootDir>/jest.assetMock.ts',
  },
  transformIgnorePatterns: [
    'node_modules/(?!react-native|@react-native|react-navigation)',
  ],
};

// apps/mobile-app/jest.config.js
// module.exports = {
//   displayName: 'mobile-app',
//   preset: '../../jest.preset.js',
//   setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
// transformIgnorePatterns: ['node_modules/(?!react-native|@react-native|react-navigation)'],
//   globals: {},
// };
