import React from 'react';
import './categories.scss';
import { CategoryFilterItem } from '@zonofi/zono-money-store';

interface CategoriesProps {
  categories: CategoryFilterItem[];
  selectedCategories: CategoryFilterItem[];
  setCategories: (val: CategoryFilterItem[]) => any;
  setSelectedCategories: (val: CategoryFilterItem[]) => any;
  onClickCategory: (val: CategoryFilterItem) => any;
}

export const Categories: React.FC<CategoriesProps> = ({
  categories,
  selectedCategories,
  setCategories,
  setSelectedCategories,
  onClickCategory,
}) => {
  return (
    <div className="categories">
      {categories?.map((item, index) => {
        const isSelected = selectedCategories?.find(
          (i) => item?.categoryId === i?.categoryId
        );
        return (
          <div
            className={`categories-item ${
              isSelected ? 'categories-item-selected' : ''
            }`}
            key={index}
            onClick={() => onClickCategory(item)}
          >
            <span className=" font-primary">{item?.categoryName}</span>
          </div>
        );
      })}
    </div>
  );
};
