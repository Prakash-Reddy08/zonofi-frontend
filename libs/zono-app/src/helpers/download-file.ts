import ReactNativeBlobUtil from 'react-native-blob-util';
import { Buffer } from 'buffer';

export const downloadCSVFile = async (filename: string, data: string) => {
  try {
    const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${filename}.csv`;
    await ReactNativeBlobUtil.fs.createFile(filePath, data, 'utf8');
  } catch (error) {
    console.error(error);
  }
};

export const downloadFile = async (
  filename: string,
  extention: string,
  data: ArrayBuffer
) => {
  try {
    const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${filename}.${extention}`;

    const buffer = Buffer.from(data);
    const base64Data = buffer.toString('base64');
    await ReactNativeBlobUtil.fs.writeFile(filePath, base64Data, 'base64');
  } catch (error) {
    console.error(error);
  }
};
