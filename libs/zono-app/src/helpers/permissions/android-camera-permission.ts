import { PermissionsAndroid } from 'react-native';
import { AndroidPermission, PermissionStatus } from '../../constants';

export const androidCameraPermission = () =>
  new Promise(async (resolve) => {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      ]);
      if (
        granted[AndroidPermission.CAMERA] !== PermissionStatus.GRANTED ||
        granted[AndroidPermission.WRITE_EXTERNAL_STORAGE] !==
          PermissionStatus.GRANTED ||
        granted[AndroidPermission.READ_EXTERNAL_STORAGE] !==
          PermissionStatus.GRANTED
      ) {
        return resolve(false);
      }
      return resolve(true);
    } catch (error) {
      return resolve(false);
    }
  });

