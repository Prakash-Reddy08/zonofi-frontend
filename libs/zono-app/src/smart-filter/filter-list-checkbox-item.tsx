import {
  ListInputItemOptions,
  dispatch,
  getFilters,
  updateListInputItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ListInputItem } from '../types';
import { CheckBoxItem } from '../common';

interface FilterListCheckBoxItemProps {
  item: any;
  index: number;
  listInputKey: ListInputItemOptions;
}

export const FilterListCheckBoxItem: React.FC<FilterListCheckBoxItemProps> = ({
  index,
  item,
  listInputKey,
}) => {
  const filterInputs = useAppSelector(getFilters);

  const listInputItem = filterInputs.listInputItem as ListInputItem;

  return (
    <CheckBoxItem
      key={item.id}
      text={item.value}
      isSelected={listInputItem[listInputKey]?.[index]?.selected}
      onPress={(selected) => {
        listInputItem[listInputKey][index].selected = !selected;
        dispatch(
          updateListInputItem({
            value: listInputItem[listInputKey],
            key: listInputKey,
          })
        );
      }}
    />
  );
};
