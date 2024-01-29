import { Platform } from 'react-native';
import localforage from 'localforage';
import { MMKVLoader } from 'react-native-mmkv-storage';

const getLocalStorage = () => {
  if (Platform.OS === 'web') {
    return localforage;
  } else {
    const encryptedStorage = new MMKVLoader().withEncryption().initialize();
    return encryptedStorage;
  }
};

export const localAppStorage = getLocalStorage();
