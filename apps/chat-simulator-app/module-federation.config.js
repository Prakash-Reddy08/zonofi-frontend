module.exports = {
  name: 'chat-simulator-app',
  library: { type: 'global', name: 'chat-simulator-app' },
  exposes: {
    './Module': './src/remote-entry.ts',
  },
  shared: (libraryName, libraryConfig) => {
    // Explicitly configure React packages with eager: false
    if (libraryName === 'react') {
      return {
        singleton: true,
        requiredVersion: false,
        eager: false,
        strictVersion: false,
      };
    }

    if (libraryName === 'react-dom') {
      return {
        singleton: true,
        requiredVersion: false,
        eager: false,
        strictVersion: false,
      };
    }

    // Don't share @zonofi packages to avoid circular dependencies
    if (libraryName.startsWith('@zonofi/')) {
      return false;
    }

    return { ...libraryConfig, singleton: false };
  },
};
