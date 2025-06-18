import { useMemo, useState } from 'react';
import { getConfigValue, isAndroid } from '@zonofi/common';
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
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
};

interface DownloadFileProps {
  saveFilePath?: string;
  downloadFormat: string;
  onClose: () => void;
  onSuccess?: () => void;
  errorMessage?: string;
  skipFileCheck?: boolean;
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
    saveFilePath = isAndroid()
      ? ReactNativeBlobUtil.fs.dirs.DownloadDir
      : ReactNativeBlobUtil.fs.dirs.DocumentDir,
    downloadFormat,
    onClose,
    onSuccess,
    errorMessage = Strings.SOMETHING_WENT_WRONG,
    skipFileCheck = false,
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

  const viewFile = async (filePath: string) => {
    if (isAndroid()) {
      await ReactNativeBlobUtil.android.actionViewIntent(filePath, mimeType);
    } else {
      await ReactNativeBlobUtil.ios.openDocument(filePath);
    }
  };

  const downloadFile = async (props: DownloadFileUrlData) => {
    const { filename, method, url, body, isShare, shareTitle } = props;
    const filePath = `${saveFilePath}/${filename}.${fileExtention}`;

    if (!isShare && !skipFileCheck && isFileExists) {
      await viewFile(filePath);
      return;
    }
    setLoading(true);

    const isUrl = url.startsWith('http');
    const requestEndPoint = isUrl
      ? url
      : `${getConfigValue('API_ENDPOINT')}${url}`;

    const headers: Record<string, string> = isUrl
      ? { 'Content-Type': 'application/json' }
      : {
          Accept: '*/*',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        };
    const requestBody = !isNull(body) ? JSON.stringify(body) : null;

    try {
      await ReactNativeBlobUtil.config({
        fileCache: true,
        path: filePath,
        appendExt: fileExtention,
        ...(isAndroid() && !requestBody
          ? {
              addAndroidDownloads: {
                useDownloadManager: true,
                notification: true,
                mime: mimeType,
                path: filePath,
              },
            }
          : {}),
      }).fetch(method, requestEndPoint, headers, requestBody);

      setLoading(false);
      setIsSuccess(true);
      setIsError(false);
      onSuccess?.();
      checkFileExists(filename);

      if (isShare) {
        const options = {
          title: shareTitle,
          url: `file://${filePath}`,
          type: mimeType,
          failOnCancel: false,
        };

        try {
          await Share.open(options);
        } catch (error) {
          console.log('Error sharing file:', error);
        }
      }
    } catch (e) {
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
