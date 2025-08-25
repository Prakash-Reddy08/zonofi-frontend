import { Alert, Platform } from 'react-native';
import {
  PERMISSIONS,
  request,
  check,
  RESULTS,
  openSettings,
} from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';
import { Strings } from '../locales';
import { dispatch, updateCurrentLocation } from '@zonofi/seller-rtk-store';

interface Params {
  onSuccess?: () => void;
}

export const useCheckLocation = ({ onSuccess }: Params) => {
  const onSuccessHandler = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        dispatch(
          updateCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          }),
        );
        onSuccess?.();
      },
      (error) => {
        if (error.code === 3) {
          // Timeout error, handle accordingly
          Alert.alert(Strings.LOCATION_REQUEST_TIMOUT_MESSAGE);
        } else {
          // Handle other errors
          // For example, inform the user that there was an issue retrieving the location
          Alert.alert(
            Strings.ERROR,
            Strings.LOCATION_ERROR_MESSAGE,
            [
              {
                text: Strings.OPEN_SETTINGS,
                onPress: () => {
                  openSettings();
                },
              },
              {},
              {
                text: Strings.CANCEL,
                onPress: () => {},
              },
            ],
            { cancelable: false },
          );
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        // maximumAge: 10000,
        //   @ts-ignore
        showLocationDialog: true,
      },
    );
  };

  const checkLocationPermission = async () => {
    try {
      const permissionType = Platform.select({
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
        android: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      });

      const result = await check(permissionType);

      switch (result) {
        case RESULTS.GRANTED:
        case RESULTS.LIMITED:
          // Permission already granted, proceed with success method
          onSuccessHandler();
          break;

        case RESULTS.DENIED:
          // Request for permission if denied
          requestPermission(permissionType, onSuccessHandler);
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

  return {
    checkLocationPermission,
  };
};

const requestPermission = async (permissionType, onSuccessHandler) => {
  try {
    const result = await request(permissionType);

    if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
      onSuccessHandler(); // Call success method on permission granted
    } else {
      showSettingsAlert(); // Show alert to enable it in settings
    }
  } catch (error) {
    console.log('Error requesting location permission: ', error);
  }
};

const showSettingsAlert = () => {
  Alert.alert(
    Strings.X_PERMISSION.replace('X', Strings.LOCATION),
    Strings.LOCATION_OPEN_SETTINGS,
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
