import { isIos } from '@zonofi/common';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { Encoding } from '../types';

export const getBase64FileData = async (file: {
  uri: string;
  type: string;
}) => {
  const filePath = isIos() ? file?.uri?.replace('file://', '') : file?.uri;

  if (isIos() && file?.type === 'application/pdf') {
    const res = await ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: 'pdf',
    }).fetch('GET', file.uri);

    return await res.readFile(Encoding.BASE_64);
  } else {
    return await ReactNativeBlobUtil.fs.readFile(filePath, Encoding.BASE_64);
  }
};
