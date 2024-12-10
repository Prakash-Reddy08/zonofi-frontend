import { CategoryFilterItem } from '@zonofi/zono-money-store';
import { useState } from 'react';

export const useCategories = () => {
  const [categories, setCategories] = useState<CategoryFilterItem[]>([
    {
      categoryName: 'All',
      categoryId: '1',
      categoryCode: '',
    },
    {
      categoryName: 'Masala',
      categoryId: '2',
      categoryCode: '',
    },
    {
      categoryName: 'Pharmacy',
      categoryId: '3',
      categoryCode: '',
    },
    {
      categoryName: 'Electronics',
      categoryId: '4',
      categoryCode: '',
    },
    {
      categoryName: 'Accessories',
      categoryId: '5',
      categoryCode: '',
    },
    {
      categoryName: 'Masala',
      categoryId: '6',
      categoryCode: '',
    },
  ]);
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryFilterItem[]
  >([]);

  const onClickCategory = (item: CategoryFilterItem) => {
    setSelectedCategories((prevState) => {
      let temp = [...prevState];

      const index = temp.findIndex(
        (obj) => obj?.categoryId === item?.categoryId
      );
      if (index === -1) {
        temp.push(item);
      } else {
        temp.splice(index, 1);
      }
      return temp;
    });
  };

  return {
    categories,
    setCategories,
    selectedCategories,
    setSelectedCategories,
    onClickCategory,
  };
};
