import AsyncStorage from '@react-native-async-storage/async-storage';
import { AsyncStorageKeys } from '../types';

export const storeDataInAsyncStorage = async (
  value: string,
  key: AsyncStorageKeys
) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {}
};

export const getDataFromAsyncStorage = async (key: AsyncStorageKeys) => {
  return await AsyncStorage.getItem(key);
};
