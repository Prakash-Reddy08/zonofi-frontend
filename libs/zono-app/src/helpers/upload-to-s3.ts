import axios from 'axios';
import { Buffer } from 'buffer';

export const uploadToS3 = (presignedUrl: string, fileUrl: string) => {
  const bufferValue = Buffer.from(fileUrl, 'base64');

  return axios.put(presignedUrl, bufferValue.buffer);
};
