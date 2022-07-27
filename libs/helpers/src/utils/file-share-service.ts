import { getFCToken, store } from '@zonofi/store';
import { PermissionsAndroid, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Share from 'react-native-share';
import { getConfigValue } from './get-config';

export const shareFile = (fileName: string, link: string ) => {
    const dirs = ReactNativeBlobUtil.fs.dirs;
    console.log(dirs.DownloadDir, 'dirs.DownloadDir')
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
      .fetch(
        'GET',
        `${baseUrl}${link}`,
        {
          Accept: 'application/pdf',
          'Content-Type': 'application/pdf',
          Authorization: `Bearer ${accessToken}`,
        }
      )
      .then(async (res) => {
        const base64 = await res.base64();
        const base64Data = `data:application/pdf;base64,` + base64;
        Share.open({ url: base64Data });
      });
  };