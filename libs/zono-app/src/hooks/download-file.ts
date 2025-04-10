import { useMemo, useState } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import { getConfigValue } from '@zonofi/common';
import {
  store,
  getToken,
  dispatch,
  showToast,
  ErrorVariants,
} from '@zonofi/seller-rtk-store';
import { isNull } from 'lodash';
import ReactNativeBlobUtil from 'react-native-blob-util';
import Share from 'react-native-share';
import { Strings } from '../constants';

const MIMEMAP: Record<string, string> = {
  csv: 'text/csv',
  pdf: 'application/pdf',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};

const REQUEST_PERMISSION_NOTIFICATION = {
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
        REQUEST_PERMISSION_NOTIFICATION
      );
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        REQUEST_PERMISSION_NOTIFICATION
      );
    }
    return true;
  } catch (err) {
    console.warn(err);
    return false;
  }
};

interface DownloadFileProps {
  saveFilePath?: string;
  downloadFormat: string;
  onClose: () => void;
  onSuccess?: () => void;
  errorMessage?: string;
}

export interface DownloadFileUrlData {
  filename: string;
  method: 'GET' | 'POST';
  url: string;
  body: null | any;
  isShare?: boolean;
  shareTitle?: string;
}

export const useDownloadFile = (props: DownloadFileProps) => {
  const {
    saveFilePath = ReactNativeBlobUtil.fs.dirs.DownloadDir,
    downloadFormat,
    onClose,
    onSuccess,
    errorMessage = Strings.SOMETHING_WENT_WRONG,
  } = props;
  const [isFileExists, setIsFileExists] = useState<boolean | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const token = getToken(store.getState());

  const { mimeType, fileExtention } = useMemo(() => {
    if (downloadFormat.includes('/')) {
      const fileExtention = downloadFormat.split('/').at(-1);
      return { mimeType: downloadFormat, fileExtention };
    } else {
      const mimeType = MIMEMAP?.[downloadFormat] || '**/**';
      return { mimeType, fileExtention: downloadFormat };
    }
  }, [downloadFormat]);

  const checkFileExists = async (fileName: string) => {
    const filePath = `${saveFilePath}/${fileName}.${fileExtention}`;
    const fileExists = await ReactNativeBlobUtil.fs.exists(filePath);
    setIsFileExists(fileExists);
    return fileExists;
  };

  const downloadFile = async (props: DownloadFileUrlData) => {
    const { filename, method, url, body, isShare, shareTitle } = props;
    const filePath = `${saveFilePath}/${filename}.${fileExtention}`;

    if (!isShare && isFileExists) {
      ReactNativeBlobUtil.android.actionViewIntent(filePath, mimeType);
    } else {
      setLoading(true);
      const hasPermission = await requestPermission();
      if (!hasPermission) {
        setLoading(false);
        onClose();
        Alert.alert(
          'Permission denied',
          'Storage permission is required to download the file.'
        );
        return;
      }
      const isUrl = url.startsWith('http');
      const requestEndPoint = isUrl
        ? url
        : `${getConfigValue('API_ENDPOINT')}${url}`;

      const headers: Record<string, string> = isUrl
        ? {
            'Content-Type': 'application/json',
          }
        : {
            Accept: '*/*',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          };
      const requestBody = !isNull(body) ? JSON.stringify(body) : null;

      ReactNativeBlobUtil.config({
        fileCache: true,
        path: filePath,
        appendExt: fileExtention,
        ...(!requestBody
          ? {
              addAndroidDownloads: {
                useDownloadManager: true,
                notification: true,
                mime: mimeType,
                path: filePath,
              },
            }
          : {}),
      })
        .fetch(method, requestEndPoint, headers, requestBody)
        .then(async () => {
          setLoading(false);
          setIsSuccess(true);
          setIsError(false);
          onSuccess?.();
          checkFileExists(filename);

          if (isShare) {
            const filePath = `${saveFilePath}/${filename}.${fileExtention}`;

            const options = {
              title: shareTitle,
              url: `file://${filePath}`, // You need to prefix file paths with "file://"
              type: mimeType, // MIME type for PDFs
              failOnCancel: false,
            };

            try {
              const shareResponse = await Share.open(options);
              console.log('Share response:', shareResponse);
            } catch (error) {
              console.log('Error sharing file:', error);
            }
          }
        })
        .catch((e) => {
          setLoading(false);
          setIsSuccess(false);
          setIsError(true);
          onClose();
          dispatch(
            showToast({
              canDisplay: true,
              message: errorMessage,
              responseStatus: 'Error',
              type: ErrorVariants.DANGER,
            })
          );
        });
    }
  };
  return {
    downloadFile,
    checkFileExists,
    isLoading,
    isFileExists,
    isSuccess,
    isError,
  };
};
