import axios from 'axios';
// import RNFS from 'react-native-fs';
var Buffer = require('buffer/').Buffer;

const UploadToS3New = async (presignedurl, file, headers) => {
  console.log('entered 1', file);
  var options = {
    timeout: 2 * 60 * 1000,
    headers: {
      // ...headers,
      'Content-Type': file.type,
      // 'Access-Control-Allow-Origin': '*',
      // //   'Content-Type': 'image/png',
      // ContentEncoding: 'base64',
      // 'x-amz-acl': 'public-read',
    },
  };
  //   const base64 = await RNFS.readFile(file.uri, 'base64');
  let bufferValue = Buffer.from(
    file.uri.replace(/^data:application\/pdf;base64,/, ''),
    'base64',
  );
  if (file.type.startsWith('image')) {
    bufferValue = Buffer.from(
      file.uri.replace(/^data:image\/\w+;base64,/, ''),
      'base64',
    );
    console.log('entered image', bufferValue);
  }

  console.log('entered 2', bufferValue.buffer);
  //Uint8Array is transformed to buffer
  return axios.put(presignedurl, bufferValue.buffer, options);
};

export default UploadToS3New;
