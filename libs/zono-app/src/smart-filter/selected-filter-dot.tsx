import { StyleSheet, View } from 'react-native';
import {
  useAppSelector,
  getMobileFilterByScreen,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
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

export const SelectedFilterDot: React.FC<FilterSelectionOptionProps> = ({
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
    let tempCnt = 0;
    if (item === 'Sort') {
      tempCnt += hasSelectedSort(sortFilter);
    }
    if (item === 'Date Range' && dateRange) {
      tempCnt += hasSelectedDateRange(dateRange);
    }
    if (isListFilterKey(item)) {
      tempCnt += countSelectedListFilter(listFilter, item);
    }
    if (isSectionFilterKey(item)) {
      tempCnt += countSelectedSectionFilter(sectionFilter, item);
    }
    if (isTreeFilterKey(item)) {
      tempCnt += countSelectedTreeFilter(treeFilter, item);
    }
    return tempCnt;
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
