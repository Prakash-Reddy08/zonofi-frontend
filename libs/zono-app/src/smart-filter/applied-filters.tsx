import { ScrollView, TouchableOpacity, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import React, { useMemo } from 'react';
import {
  useAppSelector,
  getMobileAppliedFilterByScreen,
  getMobileFilterByScreen,
  ListFilterKeys,
  SectionFilterKeys,
  TreeFilterKeys,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { SORT_FILTERS } from '../constants';
import { Text } from '../common/text';
import { FilterCommonProps } from './interface';
import { FilterSelectionItemOptions } from '../types';
import { clearAppliedFiltersByType } from './helper';
import { areDatesEqual } from '@zonofi/common';
import moment from 'moment';

interface AppliedFiltersProps extends FilterCommonProps {
  openFilters: (filter: FilterSelectionItemOptions) => void;
  containerStyle?: ViewStyle;
}

export const AppliedFilters: React.FC<AppliedFiltersProps> = ({
  hideFilters,
  screen,
  openFilters,
  containerStyle,
}) => {
  const { filters } = useAppSelector(getMobileFilterByScreen(screen));
  const appliedFilters = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const {
    booleanFilter,
    listFilter,
    sectionFilter,
    sortFilter,
    treeFilter,
    dateRange,
  } = appliedFilters || {};

  const items: FilterItemChipProps[] = useMemo(() => {
    const filterItems: FilterItemChipProps[] = [];
    if (sortFilter) {
      const current = Object.entries(SORT_FILTERS[screen] || {}).find(
        ([_, value]) =>
          value.field === sortFilter.field &&
          value.isDefault !== sortFilter.direction,
      );
      if (current) {
        filterItems.push({
          text: `Sort ${current[0]} : ${
            current[1].display[sortFilter.direction]
          }`,
          onOpen: () => openFilters('Sort'),
          onClear: () => clearAppliedFiltersByType(screen, filters, 'Sort'),
        });
      }
    }
    if (dateRange) {
      const defaultRange = filters.dateRange?.defaultRange;
      const updated =
        isUndefined(defaultRange) ||
        !(
          areDatesEqual(dateRange.startDate, defaultRange.startDate) &&
          areDatesEqual(dateRange.endDate, defaultRange.endDate)
        );
      if (updated) {
        filterItems.push({
          text: areDatesEqual(dateRange.startDate, dateRange.endDate)
            ? `${moment(dateRange.startDate).format('D MMM')}`
            : `${moment(dateRange.startDate).format('D MMM')} - ${moment(
                dateRange.endDate,
              ).format('D MMM')}`,
          onOpen: () => openFilters('Date Range'),
          onClear: () =>
            clearAppliedFiltersByType(screen, filters, 'Date Range'),
        });
      }
    }
    if (booleanFilter) {
      booleanFilter.forEach((filterKey) => {
        filterItems.push({
          text: filterKey,
          onOpen: () => openFilters(filterKey),
          onClear: () => clearAppliedFiltersByType(screen, filters, filterKey),
        });
      });
    }
    if (listFilter) {
      for (const itemKey in listFilter) {
        const filterKey = itemKey as ListFilterKeys;
        if (hideFilters?.includes(filterKey)) continue;
        const item = listFilter[filterKey];
        if (item?.length) {
          filterItems.push({
            text:
              item.length === 1
                ? `${itemKey}: ${item[0].value}`
                : `${itemKey}: ${item.length}`,
            onOpen: () => openFilters(filterKey),
            onClear: () =>
              clearAppliedFiltersByType(screen, filters, filterKey),
          });
        }
      }
    }
    if (sectionFilter) {
      for (const itemKey in sectionFilter) {
        const filterKey = itemKey as SectionFilterKeys;
        if (hideFilters?.includes(filterKey)) continue;
        const item = sectionFilter[filterKey];
        if (item?.length) {
          filterItems.push({
            text:
              item.length === 1
                ? `${itemKey}: ${item[0].value}`
                : `${itemKey}: ${item.length}`,
            onOpen: () => openFilters(filterKey),
            onClear: () =>
              clearAppliedFiltersByType(screen, filters, filterKey),
          });
        }
      }
    }
    if (treeFilter) {
      for (const itemKey in treeFilter) {
        const filterKey = itemKey as TreeFilterKeys;
        if (hideFilters?.includes(filterKey)) continue;
        const item = treeFilter[filterKey];
        if (item?.length) {
          filterItems.push({
            text:
              item.length === 1
                ? `${itemKey}: ${item[0].value}`
                : `${itemKey}: ${item.length}`,
            onOpen: () => openFilters(filterKey),
            onClear: () =>
              clearAppliedFiltersByType(screen, filters, filterKey),
          });
        }
      }
    }
    return filterItems;
  }, [
    booleanFilter,
    dateRange,
    filters,
    hideFilters,
    listFilter,
    openFilters,
    screen,
    sectionFilter,
    sortFilter,
    treeFilter,
  ]);

  return (
    <View
      style={[
        {
          backgroundColor: colors['lightTheme'].transparent,
        },
        globalStyles.flexRow,
        globalStyles.bottomBorderR8,
      ]}
    >
      <ScrollView horizontal showsHorizontalScrollIndicator persistentScrollbar>
        {items.map((item, index) => (
          <FilterItemChip
            key={index}
            {...item}
            containerStyle={containerStyle}
          />
        ))}
      </ScrollView>
    </View>
  );
};

interface FilterItemChipProps {
  text: string;
  onOpen: () => void;
  onClear: () => void;
  containerStyle?: ViewStyle;
}

const FilterItemChip: React.FC<FilterItemChipProps> = ({
  text,
  onOpen,
  onClear,
  containerStyle,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.mH4,
        globalStyles.pV5,
        globalStyles.pH8,
        globalStyles.mV8,
        globalStyles.borderRd50,
        globalStyles.borderWidth1,
        {
          backgroundColor: colors['lightTheme'].white,
          borderColor: colors['lightTheme'].black,
        },
        containerStyle,
      ]}
    >
      <TouchableOpacity onPress={onOpen}>
        <Text
          style={[
            { color: colors['lightTheme'].black },
            globalStyles.ttHovesDemiBold14,
            globalStyles.pR4,
          ]}
        >
          {text}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onClear}>
        <Icon
          type="entypo"
          name="circle-with-cross"
          size={20}
          color={colors['lightTheme'].black}
        />
      </TouchableOpacity>
    </View>
  );
};
