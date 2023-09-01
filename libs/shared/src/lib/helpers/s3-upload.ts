import axios from 'axios';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Buffer = require('buffer/').Buffer;

export const UploadToS3 = (
  presignedUrl: string,
  file: any,
  onUploadProgress?: (e: any) => void
) => {
  const options = {
    timeout: 2 * 60 * 1000,
    headers: {
      'Content-Type': file.type,
    },
    onUploadProgress: onUploadProgress,
  };
  let bufferValue = Buffer.from(
    file.uri?.replace(/^data:application\/pdf;base64,/, ''),
    'base64'
  );
  if (file.type?.startsWith('image')) {
    bufferValue = Buffer.from(
      file.uri.replace(/^data:image\/\w+;base64,/, ''),
      'base64'
    );
  }

  return axios.put(presignedUrl, bufferValue.buffer, options);
};

export const RemoveFromS3 = (
  presignedUrl: string,
) => {
  return axios.delete(presignedUrl);
};