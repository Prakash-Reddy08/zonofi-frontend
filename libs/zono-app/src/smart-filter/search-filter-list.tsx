import {
  ListInputItemOptions,
  getFilters,
  store,
} from '@zonofi/seller-rtk-store';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { useState } from 'react';
import { FilterListCheckBoxItem } from './filter-list-checkbox-item';
import { FilterListRadioButtonItem } from './filter-list-radio-button-item';
import { colors, globalStyles } from '../styles';
import { TextInput } from 'react-native';
import { Strings } from '../constants';
import { Text } from '../common';

interface SearchFilterListProps {
  listInputKey: ListInputItemOptions;
  onSearch?: (searchKey: string) => void;
}

const SearchFilterListView: React.FC<SearchFilterListProps> = ({
  listInputKey,
  onSearch = (_: string) => {},
}) => {
  const filterInputs = getFilters(store.getState());

  const searchListInputItem = filterInputs.searchListInputItem[listInputKey];

  const dataToRender = searchListInputItem.listInputItem;

  const [searchKey, setSearckKey] = useState(
    searchListInputItem?.searchTerm || ''
  );

  const renderItem = React.useCallback(
    ({ item, index }) => {
      return item?.eitherOr ? (
        <FilterListRadioButtonItem
          index={index}
          item={item}
          listInputKey={listInputKey}
          isSearch={true}
        />
      ) : (
        <FilterListCheckBoxItem
          index={index}
          item={item}
          listInputKey={listInputKey}
          isSearch={true}
        />
      );
    },
    [searchListInputItem]
  );

  return (
    <>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.mV16,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {listInputKey?.toUpperCase()}
      </Text>
      <TextInput
        value={searchKey}
        style={[
          globalStyles.p12,
          globalStyles.mT12,
          globalStyles.ttHovesMedium14,
          globalStyles.borderRd8,
          {
            elevation: 5, // Android elevation for shadow
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 20,
            backgroundColor: '#fff',
            color: colors['lightTheme'].grey75Opacity,
          },
        ]}
        onChangeText={(text) => {
          setSearckKey(text);
          onSearch(text);
        }}
        placeholder={`${Strings.SEARCH}${listInputKey}`}
        placeholderTextColor={colors['lightTheme'].grey75Opacity}
      />
      <BottomSheetFlatList
        data={dataToRender}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.mR8]}
      />
    </>
  );
};

export const SearchFilterList = React.memo(SearchFilterListView);
