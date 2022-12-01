import { PermissionsAndroid, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { Share as RNShare } from 'react-native';
import Share from 'react-native-share';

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
export const downloadFileData = (
  fileName: string,
  url: string,
  mime: string
) => {
  const dirs = ReactNativeBlobUtil.fs.dirs;
  requestPermission();

  ReactNativeBlobUtil.config({
    fileCache: true,
  })
    .fetch('GET', url, {
      Accept: mime,
      'Content-Type': mime,
    })
    .then(async (res) => {
      console.log(res, 'fileResponse');

      const base64 = await res.base64();
      const base64Data = `data:${mime};base64,` + base64;

      return base64Data;
    })
    .catch((ex) => {
      console.log(ex, 'DWNLD ERROR');
    });
};

export const shareFile = (
  fileName: string,
  url: string,
  accessToken: string,
  setLoading: (state: boolean) => void,
  download = false,
  type = 'pdf'
) => {
  const dirs = ReactNativeBlobUtil.fs.dirs;
  requestPermission();
  ReactNativeBlobUtil.config({
    fileCache: true,
    appendExt: type,
    path: `${dirs.DownloadDir}/Download/zono/${fileName}`,
    addAndroidDownloads: {
      useDownloadManager: true,
      notification: true,
      mime: type === 'csv' ? 'text/plain' : 'application/pdf',
      path: `${dirs.DownloadDir}/Download/zono/${fileName}`,
    },
  })
    .fetch('GET', url, {
      Accept: type === 'csv' ? 'text/plain' : 'application/pdf',
      'Content-Type': type === 'csv' ? 'text/plain' : 'application/pdf',
      Authorization: `Bearer ${accessToken}`,
    })
    .then(async (res) => {
      if (!download) {
        const base64 = await res.base64();
        // const base64Data = `data:${mimeType};base64,` + base64;
        const base64Data = `data:application/pdf;base64,` + base64;
        Share.open({ url: base64Data });
      }
      setLoading && setLoading(false);
    })
    .catch((ex) => {
      console.log(ex, 'DWNLD ERROR');
    });
};

export const shareFilePost = (
  fileName: string,
  url: string,
  accessToken: string,
  setLoading: (state: boolean) => void,
  download = false,
  body: any
) => {
  const dirs = ReactNativeBlobUtil.fs.dirs;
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
      'POST',
      url,
      {
        'Content-Type': 'application/pdf',
      },
      JSON.stringify(body)
    )
    .then(async (res) => {
      if (!download) {
        const base64 = await res.base64();
        const base64Data = `data:application/pdf;base64,` + base64;
        Share.open({ url: base64Data });
      }
      setLoading(false);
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
