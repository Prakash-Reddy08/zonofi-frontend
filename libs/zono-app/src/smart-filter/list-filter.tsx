import {
  InputItem,
  ListFilterItem,
  ListFilterKeys,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { memo, useCallback } from 'react';
import { globalStyles } from '../styles';
import { FilterViewTitle } from './filter-section-title';
import { FilterItem } from './filter-item';

interface ListFilterViewProps extends ListFilterItem {
  filterKey: ListFilterKeys;
  onItemPress: (filterId: ListFilterKeys, state: ListFilterItem) => void;
}

const ListFilterView: React.FC<ListFilterViewProps> = ({
  multiSelect,
  value: data,
  filterKey,
  onItemPress,
}) => {
  const onPress = useCallback(
    (dataId: string) => {
      let updatedData = data;
      if (multiSelect) {
        updatedData = data.map((x) => ({
          ...x,
          selected: x.id === dataId ? !x.selected : x.selected,
        }));
      } else {
        updatedData = data.map((x) => ({
          ...x,
          selected: x.id === dataId ? !x.selected : false,
        }));
      }
      onItemPress(filterKey, { multiSelect, value: updatedData });
    },
    [data, filterKey, multiSelect, onItemPress]
  );

  const renderItem = useCallback(
    ({ item }: { item: InputItem }) => {
      return (
        <FilterItem multiSelect={multiSelect} item={item} onPress={onPress} />
      );
    },
    [multiSelect, onPress]
  );

  return (
    <>
      <FilterViewTitle title={filterKey} />
      <BottomSheetFlatList
        data={data}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.mR8]}
      />
    </>
  );
};

export const ListFilter = memo(ListFilterView);
