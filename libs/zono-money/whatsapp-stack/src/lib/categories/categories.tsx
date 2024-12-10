import React from 'react';
import { useCategories } from './useCategories';
import './categories.scss';

export const Categories: React.FC = () => {
  const {
    categories,
    selectedCategories,
    setCategories,
    setSelectedCategories,
    onClickCategory,
  } = useCategories();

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
