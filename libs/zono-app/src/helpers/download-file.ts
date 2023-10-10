import ReactNativeBlobUtil from 'react-native-blob-util';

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
    // if (!data.startsWith('%PDF')) {
    //   console.error('Invalid PDF content');
    //   return;
    // }
    const blob = new Blob([data], { type: 'application/pdf' });
    const dataUrl = URL.createObjectURL(blob);
    await ReactNativeBlobUtil.fs.createFile(filePath, data, 'utf8');
  } catch (error) {
    console.error(error);
  }
};
