import React, { useCallback, useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  getFilters,
  getMobileFilterByScreen,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _, { isEmpty, isUndefined } from 'lodash';
import { Strings } from '../constants';
import { FilterSelectionSortItem } from './filter-selection-sort-item';
import { FilterSelectionItem, SelectFilterItem } from './filter-selection-item';
import { Text } from '../common';
import { FilterCommonProps } from './interface';
import { FiltersLoader } from './filter-loader';
import { getCleanedFiltersData } from './helper';
import { FilterSelectionItemOptions } from '../types';

interface FilterSelectionSideViewProps {
  listInputItemOptions?: ListInputItemOptions[];
  searchListInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  hideSort?: boolean;
  onPressOption: (index: number) => void;
  treeInputItemOptions?: TreeInputItemOptions[];
}
export const FilterSelectionSideView: React.FC<
  FilterSelectionSideViewProps
> = ({
  listInputItemOptions,
  searchListInputItemOptions,
  stringInputItemOptions = [],
  hideSort = false,
  onPressOption,
  treeInputItemOptions,
}) => {
  const filterInputs = getFilters(store.getState());
  const sanitizedListInputOptions = listInputItemOptions?.filter((val) => {
    return !_.isUndefined(filterInputs.listInputItem?.[val]);
  });
  const sanitizedTreeInputOptions = treeInputItemOptions?.filter((val) => {
    return !_.isUndefined(filterInputs.treeInputItem?.[val]);
  });

  const sanitizedSearchListInputOptions = searchListInputItemOptions?.filter(
    (val) => {
      return !_.isUndefined(filterInputs.searchListInputItem?.[val]);
    }
  );

  const totalFilterOptions = [
    ...(stringInputItemOptions || []),
    ...(sanitizedListInputOptions || []),
    ...(sanitizedTreeInputOptions || []),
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
            globalStyles.ttHovesDemiBold12,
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
    [dateRange]
  );

  const allFilters = useMemo(() => {
    const filters = [
      ...Object.keys(listFilter),
      ...Object.keys(sectionFilter),
      ...Object.keys(treeFilter),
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
    [onPressOption]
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
        <SelectFilterItem
          key={updatedIndex}
          index={updatedIndex}
          screen={screen}
          item={item}
          onPress={() => onSelectFilter(updatedIndex)}
          selectedFilter={selectedFilter}
        />
      );
    },
    [hasSortFilters, onSelectFilter, screen, selectedFilter]
  );

  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex45Percent]}>
      {hasSortFilters && (
        <SelectFilterItem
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
