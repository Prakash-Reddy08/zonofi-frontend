// Mock implementation of react-native-blob-util for web
const ReactNativeBlobUtil = {
  fs: {
    readFile: () => Promise.resolve(''),
    writeFile: () => Promise.resolve(),
    exists: () => Promise.resolve(false),
    unlink: () => Promise.resolve(),
    dirs: {
      DocumentDir: '',
      CacheDir: '',
    },
  },
  config: () => ({
    fetch: () => Promise.resolve({ data: '' }),
  }),
  fetch: () => Promise.resolve({ data: '' }),
  wrap: (path) => path,
  polyfill: {},
};

export default ReactNativeBlobUtil;
