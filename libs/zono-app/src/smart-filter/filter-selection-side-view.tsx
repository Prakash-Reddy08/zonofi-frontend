import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  getFilters,
  store,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { Strings } from '../constants';
import { FilterSelectionSortItem } from './filter-selection-sort-item';
import { FilterSelectionItem } from './filter-selection-item';
import { Text } from '../common';

interface FilterSelectionSideViewProps {
  listInputItemOptions?: ListInputItemOptions[];
  searchListInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  hideSort?: boolean;
  onPressOption: (index: number) => void;
}
export const FilterSelectionSideView: React.FC<
  FilterSelectionSideViewProps
> = ({
  listInputItemOptions,
  searchListInputItemOptions,
  stringInputItemOptions = [],
  hideSort = false,
  onPressOption,
}) => {
  const filterInputs = getFilters(store.getState());
  const sanitizedListInputOptions = listInputItemOptions?.filter((val) => {
    return !_.isUndefined(filterInputs.listInputItem?.[val]);
  });
  const sanitizedSearchListInputOptions = searchListInputItemOptions?.filter(
    (val) => {
      return !_.isUndefined(filterInputs.searchListInputItem?.[val]);
    }
  );

  const totalFilterOptions = [
    ...(stringInputItemOptions || []),
    ...(sanitizedListInputOptions || []),
    ...(sanitizedSearchListInputOptions || []),
  ];

  const [selectedFilter, setSelectedFilter] = React.useState(0);

  const renderItem = React.useCallback(
    ({ item, index }) => {
      return (
        <FilterSelectionItem
          hideSort={hideSort}
          index={index}
          item={item}
          onPress={() => {
            if (hideSort) {
              onPressOption(index);
              if (selectedFilter !== index) {
                setSelectedFilter(index);
              }
            } else {
              onPressOption(index + 1);
              if (selectedFilter !== index + 1) {
                setSelectedFilter(index + 1);
              }
            }
          }}
          selectedFilter={selectedFilter}
          stringInputItemOptions={stringInputItemOptions}
        />
      );
    },
    [selectedFilter]
  );

  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex45Percent]}>
      {!hideSort && (
        <FilterSelectionSortItem
          onPressOption={onPressOption}
          selectedFilter={selectedFilter}
          updateSelectedFilter={() => {
            setSelectedFilter(0);
          }}
        />
      )}
      {Boolean(totalFilterOptions?.length) && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.mV16,
            globalStyles.pH18,
            globalStyles.letterSpaceOneAndtwoTenth,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.FILTERS.toUpperCase()}
        </Text>
      )}

      <BottomSheetFlatList data={totalFilterOptions} renderItem={renderItem} />
    </View>
  );
};
