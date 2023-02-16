import ImageResizer from 'react-image-file-resizer';
// import { DeleteFile } from './DeleteFile';

export const ResizeImages = (
  images: any,
  maxWidth = 1080,
  maxHeight = 1350,
  quality = 80
) =>
  new Promise((resolve, reject) => {
    let tempImages;
    if (!!images && images.constructor === Object) {
      tempImages = [images];
    } else {
      tempImages = images;
    }

    const imagesLen = tempImages.length;
    const resizedPics: any = [];

    for (let i = 0; i < imagesLen; i++) {
      const image = tempImages[i];
      const { file } = image;
      let compressFormat;
      if (file?.mime === 'image/jpeg' || file?.type === 'image/jpeg') {
        compressFormat = 'JPEG';
      } else if (file?.mime === 'image/png') {
        compressFormat = 'PNG';
      }
      if (compressFormat && ['JPEG', 'PNG'].includes(compressFormat)) {
        ImageResizer.imageFileResizer(
          file,
          maxWidth,
          maxHeight,
          compressFormat,
          quality,
          0,
          (uri) => {
            const tempObj = {
              path: uri,
              text: '',
            };
            if (image.text) {
              tempObj.text = image.text;
            }

            resizedPics.push(tempObj);
            if (i === imagesLen - 1) {
              // console.log('resized pics', resizedPics);
              resolve(resizedPics);
            }
          },
          'base64'
        );
      } else {
        resizedPics.push(image);
        if (i === imagesLen - 1) {
          resolve(resizedPics);
        }
      }
    }
  });
