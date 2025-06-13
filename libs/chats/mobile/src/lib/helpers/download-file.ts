import { isAndroid } from '@zonofi/common';
import { useState } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';

export const useFileDownloader = () => {
  const [loading, setLoading] = useState(false);
  const [fileExists, setFileExists] = useState<boolean | null>(null);

  const filePath = isAndroid()
    ? ReactNativeBlobUtil.fs.dirs.DownloadDir
    : ReactNativeBlobUtil.fs.dirs.DocumentDir;

  const checkFileExists = async (fileName: string) => {
    const path = `${filePath}/${fileName}`;
    const exists = await ReactNativeBlobUtil.fs.exists(path);
    setFileExists(exists);
    return exists;
  };

  const downloadFile = async (url: string, fileName: string) => {
    const path = `${filePath}/${fileName}`;
    setLoading(true);

    try {
      await ReactNativeBlobUtil.config({
        fileCache: true,
        path,
        ...(isAndroid()
          ? {
              addAndroidDownloads: {
                useDownloadManager: true,
                notification: true,
                path,
              },
            }
          : {}),
      }).fetch('GET', url);

      checkFileExists(fileName);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    downloadFile,
    loading,
    fileExists,
  };
};
