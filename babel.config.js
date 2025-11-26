module.exports = function (api) {
  api.cache(true);

  return {
    presets: [
      [
        '@nx/react/babel',
        {
          runtime: 'automatic',
          loose: true,
          useBuiltIns: 'usage',
        },
      ],
      [
        '@babel/preset-env',
        {
          useBuiltIns: 'entry',
          loose: true,
          shippedProposals: true,
          corejs: 3,
        },
      ],
      // Remove this line - it conflicts with @nx/react/babel
      // '@babel/preset-react',
      '@babel/preset-flow',
    ],
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            'react-native$': 'react-native-web',
            'react-native-linear-gradient': 'react-native-web-linear-gradient',
            'react-native-localization': 'react-localization',
            'react-native-maps': 'react-native-web-maps',
            'victory-native': 'victory',
          },
        },
      ],
      ['@babel/plugin-proposal-private-methods', { loose: true }],
      ['@babel/plugin-transform-private-methods', { loose: true }],
      ['@babel/plugin-proposal-private-property-in-object', { loose: true }],
      ['@babel/plugin-proposal-class-properties', { loose: true }],
      // Remove this line - it conflicts with the automatic runtime
      // ['@babel/plugin-transform-react-jsx', { loose: true }],
      ['@babel/plugin-proposal-export-default-from', { loose: true }],
      ['@babel/plugin-proposal-object-rest-spread'],
    ],
  };
};
