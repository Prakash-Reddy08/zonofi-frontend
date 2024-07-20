import { dispatch, showToast } from '@zonofi/seller-rtk-store';
import { ErrorVariants } from '@zonofi/zono-app';
import { useState } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

const reqNotificationObj = {
  title: 'Storage Permission',
  message: 'This app needs access to your storage to download files.',
  buttonNeutral: 'Ask Me Later',
  buttonNegative: 'Cancel',
  buttonPositive: 'OK',
};

const requestPermission = async () => {
  try {
    if (Platform.OS === 'android') {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        reqNotificationObj
      );
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        reqNotificationObj
      );
    }
    return true;
  } catch (err) {
    console.warn(err);
    return false;
  }
};

export const useFileDownloader = () => {
  const [loading, setLoading] = useState(false);

  const downloadFile = async (url: string, fileName: string) => {
    const hasPermission = await requestPermission();
    if (!hasPermission) {
      Alert.alert(
        'Permission denied',
        'Storage permission is required to download the file.'
      );
      return;
    }
    const path = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${fileName}`;
    ReactNativeBlobUtil.config({
      fileCache: true,
      path,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        path,
      },
    })
      .fetch('GET', url)
      .then((response) => {
        if (response.data) {
          setLoading(false);
        }
      })
      .catch((err) => {
        dispatch(
          showToast({
            canDisplay: true,
            message: 'Failed to download file',
            type: ErrorVariants.DANGER,
            responseStatus: JSON.stringify(err),
          })
        );
        setLoading(false);
      });
  };

  return { downloadFile, loading };
};
