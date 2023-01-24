function UploadToS3(presignedurl: string, file: { type: string }) {
  // from http://blog.rudikovac.com/react-native-upload-any-file-to-s3-with-a-presigned-url/
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.timeout = 2 * 60 * 1000;
    xhr.upload.addEventListener(
      'progress',
      (e) => {
        // handle notifications about upload progress: e.loaded / e.total
        //  console.log('progress');
        //  console.log(e);
      },
      false
    );
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          // Successfully uploaded the file.
          //  console.log('successfully uploaded to s3');
          //  console.log('xhr response', xhr);
          resolve(true);
        } else {
          // The file could not be uploaded.
          //  console.log('failed to upload to s3');
          console.log('xhr', xhr);
          reject();
        }
      }
    };
    xhr.ontimeout = (e) => {
      //  console.log('image upload timedout');
      xhr.abort();
      reject();
    };
    xhr.open('PUT', presignedurl);
    // xhr.setRequestHeader ('X-Amz-ACL', 'public-read');
    // for text file: text/plain, for binary file: application/octet-stream
    xhr.setRequestHeader('Content-Type', file.type);
    // xhr.setRequestHeader('ContentEncoding', 'base64');
    xhr.send(file);
  });
}

export default UploadToS3;
