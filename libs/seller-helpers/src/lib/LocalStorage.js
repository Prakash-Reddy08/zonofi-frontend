import AsyncStorage from '@react-native-async-storage/async-storage';
import localForage from 'localforage';
import { isWeb } from './config';

let localStorage;
if (isWeb()) {
  //   localForage.setDriver([localForage.WEBSQL, localForage.INDEXEDDB]);
  // localForage.setDriver(localForage.LOCALSTORAGE);
  localStorage = localForage;
} else {
  localStorage = AsyncStorage;
}
export default localStorage;
