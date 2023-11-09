import {
    useAppSelector,
    updateSelectedCategory,
    dispatch,
    getSelectedCategory,
  } from '@zonofi/seller-rtk-store';
  import { Avatar, SelectDropDown } from '@zonofi/shared';
  import _ from 'lodash';
  import React from 'react';
  
  /* eslint-disable-next-line */
  export interface CategoryDropDownProps {}
  
  export const CategoryDropDown: React.FC<CategoryDropDownProps> = () => {
    const selectedCategory = useAppSelector(getSelectedCategory);

    const categoryList = [
     {
        id: 'expired',
        mainText: 'Expired'
    },
    {
        id: 'notExpired',
        mainText: 'Not Expired'
    }
]
  
    const onSelect = (id: string) => {
      const temp = categoryList.find((x) => x.id === id);
      if (temp) {
        const selected = { id: temp.id, name: temp.mainText };
        dispatch(updateSelectedCategory(selected));
      }
      if (_.isUndefined(temp)) {
        dispatch(updateSelectedCategory({ id: '', name: '' }));
      }
    };
  
    return (
      <SelectDropDown
        title={`Category*`}
        optionList={categoryList}
        inlineView={true}
        onSelect={onSelect}
        initialValue={
          !_.isEmpty(selectedCategory.id)
            ? [
                {
                  id: selectedCategory.id,
                  mainText: selectedCategory.name,
                },
              ]
            : undefined
        }
      />
    );
  };
  
  export default CategoryDropDown;
  