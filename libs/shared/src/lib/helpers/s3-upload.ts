export const UploadToS3 = (presignedUrl: string, file: any) => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.timeout = 2 * 60 * 1000;
    xhr.upload.addEventListener(
      'progress',
      (e) => {
        console.log(e);
      },
      false
    );
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          resolve(true);
        } else {
          console.log('xhr', xhr);
          reject();
        }
      }
    };
    xhr.ontimeout = (e) => {
      xhr.abort();
      reject();
    };
    xhr.open('PUT', presignedUrl);
    xhr.setRequestHeader('Content-Type', file.type);
    xhr.send(file);
  });
};
