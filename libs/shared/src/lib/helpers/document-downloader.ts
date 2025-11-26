import axios from 'axios';
import { Buffer } from 'buffer';

export const getBufferFromFile = async (linkSource: string) => {
  let blobData: Buffer;
  if (linkSource.startsWith('data:')) {
    const checkText = 'base64,';
    const index = linkSource.indexOf(checkText);
    const data = linkSource.slice(index + checkText.length);
    blobData = Buffer.from(data);
  } else {
    const response = await axios.get(linkSource, {
      method: 'GET',
      responseType: 'blob',
    });
    blobData = response.data;
  }
  return blobData;
};

export const downloadFile = async (linkSource: string, fileName: string) => {
  const blobData = await getBufferFromFile(linkSource);
  const url = window.URL.createObjectURL(
    new Blob([blobData], { type: 'application/octet-stream' })
  );
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', fileName); //or any other extension
  document.body.appendChild(link);
  link.click();
  link.parentNode?.removeChild(link);
};

export const openFileInNewTab = (url: string, filename: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.download = filename;
  link.click();
};
