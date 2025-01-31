import { readFile } from 'fs';

export const convertToBlob = async (filePath) => {
  return new Promise((resolve, reject) => {
    readFile(filePath, (err, data) => {
      if (err) {
        return reject(err);
      }

      // Create a blob-like object from the file content
      const blob = new Blob([data], { type: 'text/csv' });
      resolve(blob);
    });
  });
};

// Convert Blob to Base64
export const blobToBase64 = async (blob) => {
  const arrayBuffer = await blob.arrayBuffer();
  return Buffer.from(arrayBuffer).toString('base64');
};
