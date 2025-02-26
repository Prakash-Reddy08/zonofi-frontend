import { CategoryChildren } from '@zonofi/seller-rtk-store';
import { UploadFile } from '@zonofi/zono-app';

export interface PhotoProps extends UploadFile {
  id: string;
  isEmpty?: boolean;
  isSelected?: boolean;
}

export interface SelectCategoryItem extends Omit<CategoryChildren, 'children'> {
  isSelected?: boolean;
  categoryHeirarchy: string;
  children: SelectCategoryItem[];
}
