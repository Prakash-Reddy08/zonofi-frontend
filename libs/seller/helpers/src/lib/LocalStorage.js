import AsyncStorage from '@react-native-async-storage/async-storage';
import localForage from 'localforage';
import { Platform } from 'react-native';
// import { isWeb } from '../lib';

let localStorage;
if (Platform.OS === 'web') {
  //   localForage.setDriver([localForage.WEBSQL, localForage.INDEXEDDB]);
  // localForage.setDriver(localForage.LOCALSTORAGE);
  localStorage = localForage;
} else {
  localStorage = AsyncStorage;
}
export default localStorage;
