import {
  ListInputItem,
  ListInputItemOptions,
  getFilters,
  store,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React from 'react';
import _ from 'lodash';
import { FilterListCheckBoxItem } from './filter-list-checkbox-item';

interface FilterListProps {
  listInputKey: ListInputItemOptions;
}

const FilterListView: React.FC<FilterListProps> = ({ listInputKey }) => {
  const filterInputs = getFilters(store.getState());

  const listInputItem = filterInputs.listInputItem as ListInputItem;
  const searchInputItem = filterInputs.searchInputItem
    .listInputItem as ListInputItem;

  const dataToRender =
    filterInputs.searchInputItem.searchTerm !== '' &&
    searchInputItem[listInputKey]?.length > 0
      ? searchInputItem[listInputKey]
      : listInputItem[listInputKey];

  const renderItem = React.useCallback(
    ({ item, index }) => {
      return (
        <FilterListCheckBoxItem
          index={index}
          item={item}
          listInputKey={listInputKey}
        />
      );
    },
    [listInputItem]
  );

  return (
    //@ts-ignore
    <BottomSheetFlatList
      data={dataToRender}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
  );
};

export const FilterList = React.memo(FilterListView);
