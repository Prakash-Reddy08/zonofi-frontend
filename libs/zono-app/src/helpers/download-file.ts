import ReactNativeBlobUtil, {
  ReactNativeBlobUtilFetchPolyfill,
  ReactNativeBlobUtilFile,
} from 'react-native-blob-util';
import { TextDecoder } from 'util';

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
  data: string
) => {
  try {
    const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${filename}.${extention}`;
    // const byteData = Buffer.from(data, 'ascii');
    // const newData = data.toString();
    // console.log(data.trim().startsWith('%PDF'), data.trim().endsWith('%%EOF'));
    // const base64Data = Buffer.from(data, 'binary').toString('base64');
    // console.warn(ReactNativeBlobUtil.polyfill.Blob.readBlob(data));
    // await ReactNativeBlobUtil.fs.createFile(filePath, base64Data, 'base64');
    await ReactNativeBlobUtil.fs
      .writeStream(filePath, 'ascii', false)
      .then((stream) => {
        stream.write(data);
        return stream.close();
      });
    // const reader = new FileReader();

    // // Set up an onload callback to handle the result
    // reader.onload = async () => {
    //   // Get the result (text data in UTF-8)
    //   const utf8Text = reader.result as string;

    //   // Now you can write the UTF-8 text to the file
    //   await ReactNativeBlobUtil.fs.writeFile(filePath, utf8Text);

    //   console.log('File written successfully');
    // };
    // reader.readAsText(data, 'UTF-8');
  } catch (error) {
    console.error(error);
  }
};
