import {
  InputItem,
  ListInputItemOptions,
  dispatch,
  getFilters,
  updateListInputItem,
  updateSearchListInputItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { RadioButtonItem } from '../common';

interface FilterListRadioButtonItemProps {
  item: any;
  index: number;
  listInputKey: ListInputItemOptions;
  isSearch?: boolean;
}

export const FilterListRadioButtonItem: React.FC<
  FilterListRadioButtonItemProps
> = ({ index, item, listInputKey, isSearch = false }) => {
  const filterInputs = useAppSelector(getFilters);
  const listInputItem = filterInputs.listInputItem;
  const searchListInputItem = filterInputs.searchListInputItem;

  const onItemPress = () => {
    const itemList =
      listInputItem[listInputKey] ||
      searchListInputItem[listInputKey].listInputItem;
    const currentItem = itemList?.[index];
    const updatedItem = {
      ...currentItem,
      selected: !currentItem?.selected,
    };
    const updatedList = [
      ...itemList.map((item) => ({
        ...item,
        selected: false,
      })),
    ];
    updatedList[index] = updatedItem;
    if (isSearch) {
      dispatch(
        updateSearchListInputItem({
          key: listInputKey,
          value: {
            searchTerm: searchListInputItem[listInputKey].searchTerm,
            listInputItem: updatedList,
          },
        })
      );
    } else {
      dispatch(
        updateListInputItem({
          value: updatedList,
          key: listInputKey,
        })
      );
    }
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

interface FilterRadioButtonItemProps {
  item: InputItem;
  onPress: (id: string | number) => void;
}

export const FilterRadioButtonItem: React.FC<FilterRadioButtonItemProps> = ({
  item,
  onPress,
}) => {
  return (
    <RadioButtonItem
      key={item.id}
      text={item.value}
      isSelected={item.selected}
      onPress={() => onPress(item.id)}
    />
  );
};
