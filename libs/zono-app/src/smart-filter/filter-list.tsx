import {
  ListInputItem,
  ListInputItemOptions,
  getAppliedFilters,
  getFilters,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React from 'react';
import { FilterListCheckBoxItem } from './filter-list-checkbox-item';
import { FilterListRadioButtonItem } from './filter-list-radio-button-item';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';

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
          globalStyles.ttHovesDemiBold10,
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
