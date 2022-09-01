import ImageResizer from 'react-native-image-resizer';
// import { DeleteFile } from './DeleteFile';

export const ResizeImages = (
  images,
  maxWidth = 1080,
  maxHeight = 1350,
  quality = 80,
) =>
  new Promise((resolve, reject) => {
    let tempImages;
    if (!!images && images.constructor === Object) {
      tempImages = [images];
    } else {
      tempImages = images;
    }

    const imagesLen = tempImages.length;
    const resizedPics = [];

    for (let i = 0; i < imagesLen; i++) {
      const image = tempImages[i];
      console.log('image--', image);
      let { path, mime, width, height } = image;
      // if (!!maxWidth && width > maxWidth) {
      //   width = maxWidth;
      // }
      // if (!!maxHeight && height > maxHeight) {
      //   height = maxHeight;
      // }
      console.log('image--1', width, height);
      let compressFormat;
      if (mime === 'image/jpeg') {
        compressFormat = 'JPEG';
      } else if (mime === 'image/png') {
        compressFormat = 'PNG';
      }
      if (['JPEG', 'PNG'].includes(compressFormat)) {
        ImageResizer.createResizedImage(
          path,
          width,
          height,
          compressFormat,
          quality,
        )
          .then((response) => {
            // DeleteFile (path);
            const tempObj = {
              path: response.uri,
              size: response.size,
              mime,
            };
            if (image.text) {
              tempObj.text = image.text;
            }

            resizedPics.push(tempObj);
            if (i === imagesLen - 1) {
              //  console.log('resizer inputs', width, height, quality);
              //  console.log('original pics', tempImages);
              console.log('resized pics', resizedPics);
              resolve(resizedPics);
            }
          })
          .catch((err) => {
            //  console.log(err);
            resolve(resizedPics);
          });
      } else {
        resizedPics.push(image);
        if (i === imagesLen - 1) {
          resolve(resizedPics);
        }
      }
    }
  });
