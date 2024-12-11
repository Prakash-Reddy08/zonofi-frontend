import { CategoryChildren } from '@zonofi/seller-rtk-store';
import { AddProductCategory, IAddProduct } from './add-product-context';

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
const getValidateProductPayload = (
  payload: IAddProduct,
  excludeValidation?: (keyof IAddProduct)[]
) => {
  console.log('product validation => ', payload);
  const errors = [];
  if (!payload.title && !excludeValidation?.includes('title')) {
    errors.push(`Product title is required`);
  }
  if (!payload.sku && !excludeValidation?.includes('sku')) {
    errors.push(`Sku code is required`);
  }
  if (!payload.price && !excludeValidation?.includes('price')) {
    errors.push(`Selling price is required`);
  }
  if (!payload.category.length && !excludeValidation?.includes('category')) {
    errors.push(`Category  is required`);
  }
  return errors;
};

/**
 * take root category tree children from product details payload and return selected categories,
 * @param categoryInput { CategoryChildren } - ' __root_category__' children,
 * @returns {AddProductCategory[]} -  selected categories,
 */
export const modifiedCategoryPayload = (
  categoryInput: CategoryChildren | undefined
): AddProductCategory[] => {
  const categoryOutput: AddProductCategory[] = [];
  if (categoryInput) {
    recurseCategory(categoryInput, categoryOutput);
  }
  return categoryOutput;
};

const recurseCategory = (
  categoryInput: CategoryChildren,
  categoryOutput: AddProductCategory[]
) => {
  if (categoryInput.children.length) {
    for (let i = 0; i < categoryInput.children.length; i++) {
      categoryInput.children[
        i
      ].name = `${categoryInput.name}-${categoryInput.children[i].name}`;
      recurseCategory(categoryInput.children[i], categoryOutput);
    }
  } else {
    categoryOutput.push({
      id: categoryInput.id,
      categoryHeirarchy: categoryInput.name,
    });
  }
};

export { getMimeType, getFilePathWithExt, getValidateProductPayload };
