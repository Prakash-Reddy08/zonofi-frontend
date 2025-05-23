import { CategoryTreeItem } from '@zonofi/seller-rtk-store';
import { AddProductCategory, IAddProduct } from './add-product-context';
import { Strings } from '../../constants';

/*
   some filepath doesn't have ext at the end so need to append it the end. 
  */
const getFilePathWithExt = (filePath: string, mimeType: string) => {
  const fileName = filePath.split('/')?.at(-1);
  const name = fileName?.split('.')?.[0];
  const ext = mimeType.split('/').at(-1);
  return `${name}.${ext}`;
};

/*
   Function to validate the product required fields payload
   */
const getValidateProductPayload = (
  payload: IAddProduct,
  excludeValidation?: (keyof IAddProduct)[]
) => {
  const errors = [];
  if (!payload.title && !excludeValidation?.includes('title')) {
    errors.push(Strings.PRODUCT_TITLE_REQUIRED);
  }
  if (!payload.sku && !excludeValidation?.includes('sku')) {
    errors.push(Strings.SKU_CODE_REQUIRED);
  }
  if (!payload.price && !excludeValidation?.includes('price')) {
    errors.push(Strings.SELLING_PRICE_REQUIRED);
  }
  if (!payload.category.length && !excludeValidation?.includes('category')) {
    errors.push(Strings.CATEGORY_REQUIRED);
  }
  return errors;
};

/**
 * take root category tree children from product details payload and return selected categories,
 * @param categoryInput { CategoryChildren } - ' __root_category__' children,
 * @returns {AddProductCategory[]} -  selected categories,
 */
export const modifiedCategoryPayload = (
  categoryInput: CategoryTreeItem | undefined
): AddProductCategory[] => {
  const categoryOutput: AddProductCategory[] = [];
  if (categoryInput) {
    recurseCategory(categoryInput, categoryOutput);
  }
  return categoryOutput;
};

const recurseCategory = (
  categoryInput: CategoryTreeItem,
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

export { getFilePathWithExt, getValidateProductPayload };
