import { StyleSheet, View } from 'react-native';
import {
  getFilters,
  useAppSelector,
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  getMobileFilterByScreen,
  ListFilterKeys,
  SectionFilterKeys,
  TreeFilterKeys,
  TreeInputData,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { checkIfAnyItemSelected } from './recursive-tree-helper-functions';
import React, { useMemo } from 'react';
import { FilterSelectionOptionProps } from './interface';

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

function isListFilterKey(item: string): item is ListFilterKeys {
  return Object.values(ListFilterKeys).includes(item as ListFilterKeys);
}

function isSectionFilterKey(item: string): item is SectionFilterKeys {
  return Object.values(SectionFilterKeys).includes(item as SectionFilterKeys);
}

function isTreeFilterKey(item: string): item is TreeFilterKeys {
  return Object.values(TreeFilterKeys).includes(item as TreeFilterKeys);
}

const getTreeSelectedItemsCount = (inputData: TreeInputData[]): number => {
  let count = 0;
  inputData.forEach(({ selected, data }) => {
    if (data) {
      count += getTreeSelectedItemsCount(data);
    } else if (selected) {
      count += 1;
    }
  });
  return count;
};

export const FilterSelectionDot: React.FC<FilterSelectionOptionProps> = ({
  screen,
  item,
}) => {
  const { filters } = useAppSelector(getMobileFilterByScreen(screen)) || {};
  const { listFilter, sectionFilter, treeFilter } = filters || {};

  const count = useMemo(() => {
    let selectedCount = 0;
    if (isListFilterKey(item)) {
      const listFilterItems = listFilter?.[item]?.value || [];
      selectedCount = listFilterItems.filter((x) => x.selected).length;
    }
    if (isSectionFilterKey(item)) {
      const sectionFilterItems = (sectionFilter?.[item]?.value || [])?.flatMap(
        (x) => x.data
      );
      selectedCount = sectionFilterItems.filter((x) => x.selected).length;
    }
    if (isTreeFilterKey(item)) {
      const treeFilterItem = treeFilter?.[item]?.value || [];
      selectedCount = getTreeSelectedItemsCount(treeFilterItem);
    }
    return selectedCount;
  }, [item, listFilter, sectionFilter, treeFilter]);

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
