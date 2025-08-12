// Mock for react-native-blob-util
const RNBlobUtil = {
  fetch: () =>
    Promise.resolve({
      info: () => ({}),
      text: () => Promise.resolve(''),
      json: () => Promise.resolve({}),
      blob: () => Promise.resolve({}),
      base64: () => Promise.resolve(''),
    }),
  base64: {
    encode: (input) => btoa(input || ''),
    decode: (input) => atob(input || ''),
  },
  fs: {
    dirs: {
      DocumentDir: '/document-dir',
      CacheDir: '/cache-dir',
      MainBundleDir: '/main-bundle-dir',
      DCIMDir: '/dcim-dir',
      DownloadDir: '/download-dir',
      SDCardDir: '/sdcard-dir',
      SDCardApplicationDir: '/sdcard-app-dir',
      LibraryDir: '/library-dir',
    },
    exists: () => Promise.resolve(false),
    writeFile: () => Promise.resolve(''),
    appendFile: () => Promise.resolve(''),
    unlink: () => Promise.resolve(),
    readFile: () => Promise.resolve(''),
    ls: () => Promise.resolve([]),
    mkdir: () => Promise.resolve(),
    mv: () => Promise.resolve(),
    cp: () => Promise.resolve(),
    stat: () => Promise.resolve({}),
  },
  wrap: () => '',
  polyfill: () => {},
  config: () => ({}),
};

export default RNBlobUtil;

// Export all required methods/properties
export const ReactNativeBlobUtil = RNBlobUtil;
export const fs = RNBlobUtil.fs;
export const fetch = RNBlobUtil.fetch;
export const wrap = RNBlobUtil.wrap;
