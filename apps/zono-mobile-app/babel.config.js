module.exports = function (api) {
  api.cache(true);

  const isBuild = process.env.NX_TASK_TARGET_TARGET === 'build';

  return {
    presets: [
      isBuild
        ? ['@nx/react/babel', { runtime: 'automatic' }]
        : ['module:@react-native/babel-preset', { useTransformReactJSX: true }],
    ],
    plugins: [
      '@babel/plugin-proposal-export-namespace-from',
      'react-native-reanimated/plugin', // Always keep this plugin last
    ],
  };
};
