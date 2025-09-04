import { Alert, Platform } from 'react-native';
import {
  PERMISSIONS,
  request,
  check,
  RESULTS,
  openSettings,
  Permission,
} from 'react-native-permissions';
import { Strings } from '../../locales';

interface Params {
  onSuccess: () => void;
}

export const checkPhotoPermission = ({ onSuccess }: Params) => {
  const checkPermission = async () => {
    try {
      const permissionType = Platform.select({
        ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
        android: PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
      });

      const result = await check(permissionType!);

      switch (result) {
        case RESULTS.GRANTED:
        case RESULTS.LIMITED:
          // Permission already granted, proceed with success method
          onSuccess();
          break;

        case RESULTS.DENIED:
          // Request for permission if denied
          requestPermission(permissionType!, onSuccess);
          break;

        case RESULTS.BLOCKED:
          // Permission blocked, show alert to enable in settings
          showSettingsAlert();
          break;

        default:
          break;
      }
    } catch (error) {
      console.log('Error checking location permission: ', error);
    }
  };

  checkPermission();
};

const requestPermission = async (
  permissionType: Permission,
  onSuccess: () => void,
) => {
  try {
    const result = await request(permissionType);

    if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
      onSuccess(); // Call success method on permission granted
    } else {
      showSettingsAlert(); // Show alert to enable it in settings
    }
  } catch (error) {
    console.log('Error requesting location permission: ', error);
  }
};

const showSettingsAlert = () => {
  Alert.alert(
    Strings.X_PERMISSION.replace('X', 'Photo'),
    Strings.X_OPEN_SETTINGS.replace('X', 'Photo'),
    [
      {
        text: Strings.CANCEL,
        style: 'cancel',
      },
      {
        text: Strings.OPEN_SETTINGS,
        onPress: () => {
          openSettings().catch(() => {});
        },
      },
    ],
    { cancelable: false },
  );
};
