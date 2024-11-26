import { IAddProduct } from './add-product-context';

/*
 if file is 'jpg' and mime type is 'jpeg'
 then mimeType  should be 'image/jpg'
*/
const getMimeType = (filePath: string, mimeType: string) => {
  const fileNameWithExt = filePath.split('/').at(-1);
  const ext = fileNameWithExt?.split('.')?.[1];
  if (ext === 'jpg' && mimeType.split('/')?.[1] === 'jpeg') {
    return 'image/jpg';
  }
  return mimeType;
};

/*
   some filepath doesn't have ext at the end so need to append it the end. 
  */
const getFilePathWithExt = (filePath: string, mimeType: string) => {
  const fileName = filePath.split('/')?.at(-1);
  let ext = fileName?.split('.')?.[1];
  if (ext) return fileName;

  ext = mimeType.split('/').at(-1);
  return `${fileName}.${ext}`;
};

/*
   Function to validate the product required fields payload
   */
const getValidateProductPayload = (payload: IAddProduct) => {
  console.log('product validation => ', payload);
  const errors = [];
  if (!payload.title) {
    errors.push(`Product title is required`);
  }
  if (!payload.sku) {
    errors.push(`Sku code is required`);
  }
  if (!payload.price) {
    errors.push(`Selling price is required`);
  }
  if (!payload.category.length) {
    errors.push(`Category  is required`);
  }
  return errors;
};

export { getMimeType, getFilePathWithExt, getValidateProductPayload };
