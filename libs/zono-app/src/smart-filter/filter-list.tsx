import {
  FilterInputs,
  ListInputItem,
  ListInputItemOptions,
  dispatch,
  updateListInputItem,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { CheckBoxItem } from '../common';

interface FilterListProps {
  listInputKey: ListInputItemOptions;
  filterInputs: FilterInputs;
}

export const FilterList: React.FC<FilterListProps> = ({
  listInputKey,
  filterInputs,
}) => {
  const listInputItem = filterInputs.listInputItem as ListInputItem;
  const searchInputItem = filterInputs.searchInputItem
    .listInputItem as ListInputItem;

  return (
    //@ts-ignore
    <BottomSheetFlatList
      data={
        filterInputs.searchInputItem.searchTerm !== '' &&
        searchInputItem[listInputKey]?.length > 0
          ? searchInputItem[listInputKey]
          : listInputItem[listInputKey]
      }
      extraData={listInputItem[listInputKey]}
      renderItem={({ item }) => {
        const foundIndex = listInputItem[listInputKey].findIndex(
          (val) => val.id === item.id
        );

        return (
          <CheckBoxItem
            key={item.id}
            text={item.value}
            isSelected={listInputItem[listInputKey][foundIndex].selected}
            onPress={(selected) => {
              listInputItem[listInputKey][foundIndex].selected = !selected;
              dispatch(
                updateListInputItem({
                  value: listInputItem[listInputKey],
                  key: listInputKey,
                })
              );
            }}
          />
        );
      }}
    />
  );
};
