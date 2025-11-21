import {
  dispatch,
  getSelectedCategory,
  updateSelectedCategory,
  useAppSelector,
  CategoryEnum,
} from '@zonofi/seller-rtk-store';
import { DropDownOptions, SelectDropDown } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';

/* eslint-disable-next-line */
export interface CategoryDropDownProps {}

export const CategoryDropDown: React.FC<CategoryDropDownProps> = () => {
  const requiredList: DropDownOptions[] = Object.entries(CategoryEnum).map(
    ([k, v]) => ({
      id: v,
      mainText: _.startCase(_.camelCase(k)),
    })
  );

  const selectedCategory = useAppSelector(getSelectedCategory);

  const onSelect = (id: string) => {
    const temp = requiredList.find((x) => x.id === id);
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
      optionList={requiredList}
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
