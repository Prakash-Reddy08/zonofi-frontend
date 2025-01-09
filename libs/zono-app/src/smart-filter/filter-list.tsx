import {
  InputItem,
  ListFilterItem,
  ListFilterKeys,
  ListInputItem,
  ListInputItemOptions,
  getFilters,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { useCallback } from 'react';
import { FilterListCheckBoxItem } from './filter-list-checkbox-item';
import { FilterListRadioButtonItem } from './filter-list-radio-button-item';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { FilterViewTitle } from './filter-section-title';
import { FilterItem } from './filter-item';

interface FilterListProps {
  listInputKey: ListInputItemOptions;
}

const FilterListView: React.FC<FilterListProps> = ({ listInputKey }) => {
  const filterInputs = useAppSelector(getFilters);

  const listInputItem = filterInputs.listInputItem as ListInputItem;

  const dataToRender = listInputItem?.[listInputKey];

  const renderItem = React.useCallback(
    ({ item, index }) => {
      return item?.eitherOr ? (
        <FilterListRadioButtonItem
          index={index}
          item={item}
          listInputKey={listInputKey}
        />
      ) : (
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
    <>
      <Text
        style={[
          globalStyles.ttHovesDemiBold12,
          globalStyles.mT16,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {listInputKey?.toUpperCase()}
      </Text>
      <BottomSheetFlatList
        data={dataToRender}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.mR8]}
      />
    </>
  );
};

export const FilterList = React.memo(FilterListView);

interface ListFilterViewProps extends ListFilterItem {
  filterKey: ListFilterKeys;
  onItemPress: (filterId: ListFilterKeys, state: ListFilterItem) => void;
}

export const ListFilterView: React.FC<ListFilterViewProps> = ({
  multiSelect,
  value: data,
  filterKey,
  onItemPress,
}) => {
  const onPress = useCallback(
    (dataId: string | number) => {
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
