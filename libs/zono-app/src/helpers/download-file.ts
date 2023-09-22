// import ReactNativeBlobUtil from 'react-native-blob-util';

export const downloadCSVFile = async (filename: string, data: string) => {
  try {
    // const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${filename}.csv`;
    // await ReactNativeBlobUtil.fs.createFile(filePath, data, 'utf8');
  } catch (error) {
    console.error(error);
  }
};
