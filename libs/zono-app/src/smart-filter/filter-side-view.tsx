import React, { useCallback, useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  getMobileFilterByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isUndefined } from 'lodash';
import { Strings } from '../locales';
import { FilterSelectionItem } from './filter-selection-item';
import { Text } from '../common';
import { FilterCommonProps } from './interface';
import { FiltersLoader } from './filter-loader';
import { getCleanedFiltersData } from './helper';
import { FilterSelectionItemOptions } from '../types';

interface FilterSideViewProps extends FilterCommonProps {
  onPressOption: (index: number) => void;
  selectedFilter: number;
  updateInitialPageIndex: (filters: FilterSelectionItemOptions[]) => void;
}

export const FilterSideView: React.FC<FilterSideViewProps> = ({
  screen,
  onPressOption,
  selectedFilter,
  updateInitialPageIndex,
  hideFilters = [],
}) => {
  const { loading, filters = {} } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};

  const {
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
    sortFilter = {},
    dateRange,
  } = getCleanedFiltersData(filters, hideFilters);

  const hasSortFilters = useMemo(() => !isEmpty(sortFilter), [sortFilter]);
  const hasDateRangeFilter = useMemo(
    () => !isUndefined(dateRange),
    [dateRange],
  );

  const allFilters = useMemo(() => {
    const filters = [
      ...Object.keys(treeFilter),
      ...Object.keys(listFilter),
      ...Object.keys(sectionFilter),
    ] as FilterSelectionItemOptions[];
    if (hasDateRangeFilter) {
      filters.push('Date Range');
    }
    return filters;
  }, [hasDateRangeFilter, listFilter, sectionFilter, treeFilter]);

  const onSelectFilter = useCallback(
    (index: number) => {
      onPressOption(index);
    },
    [onPressOption],
  );

  useEffect(() => {
    const filters = [...allFilters];
    if (hasSortFilters) {
      filters.unshift('Sort');
    }
    updateInitialPageIndex(filters);
  }, []);

  const renderItem = React.useCallback(
    ({ item, index }: { item: FilterSelectionItemOptions; index: number }) => {
      let updatedIndex = index;
      if (hasSortFilters) updatedIndex += 1;
      return (
        <FilterSelectionItem
          key={updatedIndex}
          index={updatedIndex}
          screen={screen}
          item={item}
          onPress={() => onSelectFilter(updatedIndex)}
          selectedFilter={selectedFilter}
        />
      );
    },
    [hasSortFilters, onSelectFilter, screen, selectedFilter],
  );

  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex45Percent]}>
      {hasSortFilters && (
        <FilterSelectionItem
          key={0}
          index={0}
          screen={screen}
          item={'Sort'}
          onPress={() => onSelectFilter(0)}
          selectedFilter={selectedFilter}
        />
      )}
      {loading ? (
        <View style={[globalStyles.mV12]}>
          <FiltersLoader count={5} width={0.35} />
        </View>
      ) : (
        Boolean(allFilters?.length) && (
          <>
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                globalStyles.mV16,
                globalStyles.pH18,
                globalStyles.letterSpaceOneAndtwoTenth,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.FILTERS.toUpperCase()}
            </Text>
            <BottomSheetFlatList data={allFilters} renderItem={renderItem} />
          </>
        )
      )}
    </View>
  );
};
