import { StyleSheet, View } from 'react-native';
import {
  getFilters,
  useAppSelector,
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  getMobileFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { checkIfAnyItemSelected } from './recursive-tree-helper-functions';
import React, { useMemo } from 'react';
import { FilterSelectionOptionProps } from './interface';
import {
  countSelectedListFilter,
  countSelectedSectionFilter,
  countSelectedTreeFilter,
  hasSelectedDateRange,
  hasSelectedSort,
  isListFilterKey,
  isSectionFilterKey,
  isTreeFilterKey,
} from './helper';

interface FilterSideViewTextSelectedDotProps {
  stringInputItemOptions: StringInputItemOptions[];
  item: ListInputItemOptions | StringInputItemOptions | TreeInputItemOptions;
}

export const FilterSideViewTextSelectedDot: React.FC<
  FilterSideViewTextSelectedDotProps
> = ({ stringInputItemOptions, item }) => {
  const filterState = useAppSelector(getFilters);
  const mapAndReduceBoolean = (array: any[]) => {
    return array
      ?.map((val) => val?.selected)
      ?.reduce((prev, curr) => prev || curr, false);
  };

  const stringOptions = filterState['stringInputItem'];
  const listInputOptions = filterState['listInputItem'];
  const searchListInputOptions = filterState['searchListInputItem'];
  const treeInputOptions = filterState['treeInputItem'];

  const getTreeSelectionData = (
    item: TreeInputItemOptions
  ): { totalSelectedCount: number; isSelected: boolean } => {
    const treeData = treeInputOptions?.[item];
    const { totalSelectedCount = 0, isSelected = false } = treeData
      ? checkIfAnyItemSelected(treeData)
      : {};
    return { totalSelectedCount, isSelected };
  };

  const isFilterSelected = (
    isFilterType: string,
    filterName:
      | ListInputItemOptions
      | StringInputItemOptions
      | TreeInputItemOptions
  ) => {
    if (isFilterType === 'list') {
      return (
        mapAndReduceBoolean(filterState?.listInputItem?.[filterName]) ||
        mapAndReduceBoolean(
          filterState?.searchListInputItem?.[filterName as ListInputItemOptions]
            ?.listInputItem
        )
      );
    } else if (isFilterType === 'string') {
      return Boolean(filterState.stringInputItem?.[filterName]);
    } else if (isFilterType === 'tree') {
      const { isSelected } = getTreeSelectionData(item as TreeInputItemOptions);
      return isSelected;
    }
  };

  const filterSelected = isFilterSelected(
    stringInputItemOptions?.includes?.(item)
      ? 'string'
      : item in (listInputOptions ?? {})
      ? 'list'
      : 'tree',
    item
  );

  const { totalSelectedCount } = getTreeSelectionData(
    item as TreeInputItemOptions
  );

  const filteredOptionsLength = () => {
    if (stringInputItemOptions?.includes(item) && stringOptions?.[item]) {
      return 1;
    } else if (
      !stringInputItemOptions?.includes(item) &&
      (listInputOptions?.[item] ||
        searchListInputOptions?.[item as ListInputItemOptions])
    ) {
      return (
        listInputOptions?.[item] ||
        searchListInputOptions?.[item as ListInputItemOptions]?.listInputItem
      )?.filter((i) => i?.selected)?.length;
    } else if (treeInputOptions?.[item]) {
      return totalSelectedCount;
    }
  };

  return (
    filterSelected && (
      <View style={[styles.dot, globalStyles.flexRowAlCenterJcCenter]}>
        <Text
          style={[
            { color: colors['lightTheme'].white },
            globalStyles.ttHovesDemiBold10,
          ]}
        >
          {filteredOptionsLength()}
        </Text>
      </View>
    )
  );
};

export const FilterSelectionDot: React.FC<FilterSelectionOptionProps> = ({
  screen,
  item,
}) => {
  const { filters } = useAppSelector(getMobileFilterByScreen(screen)) || {};
  const {
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
    sortFilter = {},
    dateRange,
  } = filters || {};

  const count = useMemo(() => {
    if (item === 'Sort') {
      return hasSelectedSort(sortFilter);
    }
    if (item === 'Date Range' && dateRange) {
      return hasSelectedDateRange(dateRange);
    }
    if (isListFilterKey(item)) {
      return countSelectedListFilter(listFilter, item);
    }
    if (isSectionFilterKey(item)) {
      return countSelectedSectionFilter(sectionFilter, item);
    }
    if (isTreeFilterKey(item)) {
      return countSelectedTreeFilter(treeFilter, item);
    }
    return 0;
  }, [dateRange, item, listFilter, sectionFilter, sortFilter, treeFilter]);

  return (
    count > 0 && (
      <View style={[styles.dot, globalStyles.flexRowAlCenterJcCenter]}>
        <Text
          style={[
            { color: colors['lightTheme'].white },
            globalStyles.ttHovesDemiBold10,
          ]}
        >
          {count}
        </Text>
      </View>
    )
  );
};

const styles = StyleSheet.create({
  dot: {
    height: 20,
    width: 20,
    borderRadius: 50,
    backgroundColor: 'red',
  },
});
