import { Platform } from 'react-native';
import localforage from 'localforage';
import EncryptedStorage from 'react-native-encrypted-storage';

const getLocalStorage = () => {
  if (Platform.OS === 'web') {
    return localforage;
  } else {
    return EncryptedStorage;
  }
};

export const localAppStorage = getLocalStorage();
