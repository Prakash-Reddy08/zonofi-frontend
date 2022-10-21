import { getFCToken, store } from '@zonofi/zono-money-store';
import { PermissionsAndroid, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { Share as RNShare } from 'react-native';
import Share from 'react-native-share';

import { getConfigValue } from '@zonofi/zono-money-helpers';

const requestPermission = async () => {
  if (Platform.OS === 'android') {
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS['WRITE_EXTERNAL_STORAGE']
    );
    await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS['READ_EXTERNAL_STORAGE']
    );
  }
};

export const shareFile = (
  fileName: string,
  link: string,
  setLoading: (state: boolean) => void
) => {
  const dirs = ReactNativeBlobUtil.fs.dirs;
  const accessToken = getFCToken(store.getState());
  const baseUrl = getConfigValue('REQUEST_BASE_URL');
  requestPermission();
  ReactNativeBlobUtil.config({
    fileCache: true,
    appendExt: 'pdf',
    path: `${dirs.DownloadDir}/Download/zono/${fileName}`,
    addAndroidDownloads: {
      useDownloadManager: true,
      notification: true,
      mime: 'application/pdf',
      path: `${dirs.DownloadDir}/Download/zono/${fileName}`,
    },
  })
    .fetch('GET', `${baseUrl}${link}`, {
      Accept: 'application/pdf',
      'Content-Type': 'application/pdf',
      Authorization: `Bearer ${accessToken}`,
    })
    .then(async (res) => {
      const base64 = await res.base64();
      const base64Data = `data:application/pdf;base64,` + base64;
      setLoading(false);
      Share.open({ url: base64Data });
    });
};

export const shareMessage = (message: string) => {
  try {
    RNShare.share({
      message: message,
    });
  } catch (error) {
    alert(error);
  }
};
