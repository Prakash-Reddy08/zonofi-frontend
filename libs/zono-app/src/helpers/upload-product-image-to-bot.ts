import { getConfigValue } from '@zonofi/common';
import { getToken, store } from '@zonofi/seller-rtk-store';
import ReactNativeBlobUtil from 'react-native-blob-util';

export const UploadProductImageToBotApi = async (
  sellerWorkspaceId: string,
  filePath: string,
  onSuccess: (value?: any) => void,
  onError?: (value?: any) => void
) => {
  const accessToken = getToken(store.getState());
  const apiUrl = `${getConfigValue(
    'API_ENDPOINT'
  )}hub/bot/api/v1/parse-products/${sellerWorkspaceId}?sellerWorkspaceId=${sellerWorkspaceId}`;

  try {
    await ReactNativeBlobUtil.fetch(
      'POST',
      apiUrl,
      {
        Accept: '*/*',
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'multipart/form-data',
      },

      {
        file: ReactNativeBlobUtil.wrap(filePath),
      }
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
