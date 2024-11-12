import { CategoryChildren } from '@zonofi/seller-rtk-store';
import { UploadFile } from '@zonofi/zono-app';

export interface PhotoProps extends UploadFile {
  id: string;
  isEmpty?: boolean;
  isSelected?: boolean;
}

export interface ICategory {
  category: string;
  subCategory?: ICategory;
}
export interface SelectCategoryItem extends Omit<CategoryChildren, 'children'> {
  isSelected?: boolean;
  // 'Oil-SubOil-SubSubOil-SubSubSubOil
  categoryHeirarchy: string;
  children: SelectCategoryItem[];
}
