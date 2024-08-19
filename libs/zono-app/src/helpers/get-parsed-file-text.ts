import { getConfigValue } from '@zonofi/common';
import { getToken, store } from '@zonofi/seller-rtk-store';
import ReactNativeBlobUtil from 'react-native-blob-util';

export const getParsedText = async ({
  fileSource,
  contentType,
  sellerWorkspaceId,
}: {
  fileSource: string;
  contentType: string;
  sellerWorkspaceId: string;
}) => {
  const accessToken = getToken(store.getState());
  if (fileSource && contentType) {
    const ext = contentType.split('/')[1];
    try {
        let filePath = fileSource
        if (fileSource.startsWith('http')){
            filePath =
              `${ReactNativeBlobUtil.fs.dirs.CacheDir}/temp.${ext}`
              console.log('filePath => ', filePath);
              await ReactNativeBlobUtil.config({
                fileCache: true,
                path: filePath,
              }).fetch('GET', fileSource);
             
        }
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

      console.log('responseJson => ', responseJson);

      return responseJson?.parsedText || '';
    } catch (e) {
      console.error(e);
      return null;
    }
  }
};
