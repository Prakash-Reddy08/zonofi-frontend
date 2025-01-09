import {
  InputItem,
  ListInputItem,
  ListInputItemOptions,
  dispatch,
  getFilters,
  updateListInputItem,
  updateSearchListInputItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CheckBoxItem } from '../common';

interface FilterListCheckBoxItemProps {
  item: InputItem;
  index: number;
  listInputKey: ListInputItemOptions;
  isSearch?: boolean;
}

export const FilterListCheckBoxItem: React.FC<FilterListCheckBoxItemProps> = ({
  index,
  item,
  listInputKey,
  isSearch = false,
}) => {
  const filterInputs = useAppSelector(getFilters);
  const listInputItem = filterInputs?.listInputItem as ListInputItem;
  const searchListInputItem = filterInputs.searchListInputItem;

  const onItemPress = (selected: boolean) => {
    const itemList =
      listInputItem[listInputKey] ||
      searchListInputItem[listInputKey].listInputItem;
    const updatedItem = {
      ...itemList?.[index],
      selected: !selected,
    };
    const updatedList = [...itemList];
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
    <CheckBoxItem
      key={item?.id}
      text={item?.value || '-'}
      isSelected={item?.selected}
      onPress={onItemPress}
    />
  );
};

interface FilterCheckBoxItemProps {
  item: InputItem;
  onPress: (id: string | number) => void;
  icon?: (value: string) => JSX.Element;
}

export const FilterCheckBoxItem: React.FC<FilterCheckBoxItemProps> = ({
  item,
  onPress,
  icon,
}) => {
  return (
    <CheckBoxItem
      key={item.id}
      text={item.value}
      isSelected={item.selected}
      onPress={() => onPress(item.id)}
      icon={icon}
    />
  );
};
