import { getConfigValue, handleCopy, isWeb } from '@zonofi/common';
import {
  dispatch,
  ErrorVariants,
  getToken,
  showToast,
  useAppSelector,
  useParseFileMutation,
} from '@zonofi/seller-rtk-store';
import axios from 'axios';
import { useState } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';

export const useParseFile = (sellerWorkspaceId: string) => {
  const [parseFile, parseResponse] = useParseFileMutation();
  const [isLoading, setIsLoading] = useState(false);
  const accessToken = useAppSelector(getToken);

  const onParseFileWeb = async (fileSource: string, _: string) => {
    try {
      let data;
      const checkText = 'base64,';
      const index = fileSource.indexOf(checkText);
      if (index !== -1) {
        const mediaData = fileSource.slice(index + checkText.length);
        const byteCharacters = Buffer.from(mediaData, 'base64').toString(
          'binary'
        );
        const byteArrays = [];
        const sliceSize = 1024;
        for (
          let offset = 0;
          offset < byteCharacters.length;
          offset += sliceSize
        ) {
          const slice = byteCharacters.slice(offset, offset + sliceSize);
          const byteNumbers = new Array(slice.length);
          for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          byteArrays.push(byteArray);
        }
        data = new Blob(byteArrays, { type: '*/*' });
      } else {
        const response = await axios.get(fileSource, {
          method: 'GET',
          responseType: 'blob',
        });
        data = response.data;
      }
      const formData = new FormData();
      formData.append('file', data);
      parseFile({
        sellerWorkspaceId,
        body: formData,
      })
        .unwrap()
        .then((response) => {
          handleCopy(response);
        });
    } catch (error) {
      console.error(error);
    }
  };

  const onParseFileNative = async (fileSource: string, contentType: string) => {
    setIsLoading(true);
    try {
      const ext = contentType.split('/')[1];
      const filePath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/temp.${ext}`;

      await ReactNativeBlobUtil.config({
        fileCache: true,
        path: filePath,
      }).fetch('GET', fileSource);
      const apiUrl = `${getConfigValue(
        'API_ENDPOINT'
      )}hub/bot/api/v1/parse-file?sellerWorkspaceId=${sellerWorkspaceId}`;
      const response = await ReactNativeBlobUtil.fetch(
        'POST',
        apiUrl,
        {
          Accept: '*/*',
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'multipart/form-data',
        },
        [
          {
            name: 'file',
            filename: `temp.${ext}`,
            type: contentType,
            data: ReactNativeBlobUtil.wrap(filePath),
          },
        ]
      );

      const responseJson = await response.json();
      const parsedText = responseJson?.parsedText;
      handleCopy(parsedText);
      dispatch(
        showToast({
          canDisplay: true,
          message: 'File parsed successfully',
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        })
      );
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };

  const onParseFile = isWeb() ? onParseFileWeb : onParseFileNative;
  const fileParseLoading = isWeb() ? parseResponse?.isLoading : isLoading;

  return { onParseFile, fileParseLoading };
};
