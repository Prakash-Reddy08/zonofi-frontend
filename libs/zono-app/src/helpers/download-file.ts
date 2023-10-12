import ReactNativeBlobUtil from 'react-native-blob-util';
import { Buffer } from 'buffer';
import _ from 'lodash';

export const downloadFile = async (
  filename: string,
  extention: string,
  data: ArrayBuffer | string
) => {
  try {
    const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${filename}.${extention}`;
    if (!_.isString(data)) {
      const buffer = Buffer.from(data);
      const base64Data = buffer.toString('base64');
      await ReactNativeBlobUtil.fs.createFile(filePath, base64Data, 'base64');
    } else {
      await ReactNativeBlobUtil.fs.createFile(filePath, data, 'utf8');
    }
  } catch (error) {
    console.error(error);
  }
};
