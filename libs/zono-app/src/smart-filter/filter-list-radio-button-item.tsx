import {
  ListInputItem,
  ListInputItemOptions,
  dispatch,
  getFilters,
  updateListInputItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { RadioButtonItem } from '../common';

interface FilterListRadioButtonItemProps {
  item: any;
  index: number;
  listInputKey: ListInputItemOptions;
}

export const FilterListRadioButtonItem: React.FC<
  FilterListRadioButtonItemProps
> = ({ index, item, listInputKey }) => {
  const filterInputs = useAppSelector(getFilters);
  const listInputItem = filterInputs.listInputItem as ListInputItem;

  const onItemPress = () => {
    const itemList = listInputItem[listInputKey];
    const currentItem = itemList?.[index];
    const updatedItem = {
      ...currentItem,
      selected: !currentItem?.selected,
    };
    const updatedList = [
      ...listInputItem[listInputKey].map((item) => ({
        ...item,
        selected: false,
      })),
    ];
    updatedList[index] = updatedItem;
    dispatch(
      updateListInputItem({
        value: updatedList,
        key: listInputKey,
      })
    );
  };

  return (
    <RadioButtonItem
      key={item.id}
      text={item.value}
      isSelected={listInputItem[listInputKey]?.[index]?.selected}
      onPress={onItemPress}
    />
  );
};
