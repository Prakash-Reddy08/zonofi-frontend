import { getConfigValue } from '@zonofi/common';
import { getToken, store } from '@zonofi/seller-rtk-store';
import ReactNativeBlobUtil from 'react-native-blob-util';

export const UploadProductImageToBotApi = async (
  sellerWorkspaceId: string,
  filePath: string,
  fileType: string,
  fileWidth: number,
  fileHeight: number,
  onSuccess: (value?: any) => void,
  onError?: (value?: any) => void
) => {
  const accessToken = getToken(store.getState());
  const apiUrl = `${getConfigValue(
    'API_ENDPOINT'
  )}hub/bot/api/v1/parse-products/${sellerWorkspaceId}?sellerWorkspaceId=${sellerWorkspaceId}&width=${fileWidth}&height=${fileHeight}`;

  try {
    const fileInfo = await ReactNativeBlobUtil.fs.lstat(filePath);
    await ReactNativeBlobUtil.fetch(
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
          filename:
            fileInfo?.[0]?.filename || `temp.${fileType.split('/')?.[1]}`,
          type: fileType,
          data: ReactNativeBlobUtil.wrap(filePath),
        },
      ]
    )
      .then((response) => response.json())
      .then((result) => {
        onSuccess(result);
      })
      .catch((error) => {
        onError?.(error);
      });
  } catch (error) {
    onError?.();
  }
};
