import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import React, { useMemo } from 'react';
import {
  ListInputItem,
  StringInputItem,
  dispatch,
  getAppliedFilters,
  isInitialSort,
  updateAppliedFilters,
  updateFiltersActive,
  updateInitialSortField,
  updateListInputItem,
  updateSortField,
  updateStringInputItems,
  useAppSelector,
  getMobileAppliedFilterByScreen,
  getMobileFilterByScreen,
  ListFilterKeys,
  SectionFilterKeys,
  TreeFilterKeys,
  SortDirection,
} from '@zonofi/seller-rtk-store';
import _, { isUndefined } from 'lodash';
import {
  InitialSortValues,
  SORT_FILTERS,
  SortField,
  SortFilters,
} from '../constants';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Text } from '../common/text';
import { FilterCommonProps } from './interface';
import { FilterSelectionItemOptions } from '../types';
import { clearAppliedFiltersByType } from './helper';
import { areDatesEqual } from '@zonofi/common';
import moment from 'moment';

interface FilterChipProps {
  filterText: string;
  onClear: () => void;
  onPress?: () => void;
}

export const FilterChip: React.FC<FilterChipProps> = ({
  filterText,
  onClear,
  onPress,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.mH4,
        globalStyles.pV4,
        globalStyles.pH8,
        globalStyles.mV8,
        {
          backgroundColor: colors['lightTheme'].white,
          borderRadius: 50,
          borderWidth: 1,
          borderColor: colors['lightTheme'].black,
        },
      ]}
    >
      <TouchableOpacity onPress={onPress}>
        <Text
          style={[
            {
              color: colors['lightTheme'].black,
            },
            globalStyles.ttHovesDemiBold14,
            globalStyles.pR4,
          ]}
        >
          {filterText}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          onClear?.();
          dispatch(updateFiltersActive(false));
          dispatch(updateAppliedFilters());
        }}
      >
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

interface AppliedFiltersProps {
  initialSortValue?: SortField;
  openFilters?: () => void;
}

export const AppliedFilters: React.FC<AppliedFiltersProps> = ({
  initialSortValue = InitialSortValues.defaultInitialSort,
  openFilters,
}) => {
  const appliedFilters = useAppSelector(getAppliedFilters);

  const openFiltersPress = () => {
    dispatch(updateFiltersActive(false));
    openFilters?.();
  };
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
        <SortFilterChip
          sortValue={appliedFilters?.sortField}
          initialSort={initialSortValue}
        />
        <StringFilterChip
          stringFilter={appliedFilters?.stringInputItem as StringInputItem}
        />
        <ListFilterChip
          listFilter={appliedFilters?.listInputItem as ListInputItem}
          openFilters={openFiltersPress}
        />
        <ListFilterChip
          listFilter={
            Object.fromEntries(
              Object.entries(appliedFilters?.searchListInputItem || {}).map(
                ([key, { listInputItem }]) => [key, listInputItem]
              )
            ) as ListInputItem
          }
          openFilters={openFiltersPress}
        />
      </ScrollView>
    </View>
  );
};

const SortFilterChip = (props: {
  sortValue: SortField;
  initialSort: SortField;
}) => {
  const { sortValue, initialSort } = props;
  if (sortValue && !isInitialSort(initialSort, sortValue)) {
    const temp = Object.values(SortFilters).find(
      (sort) => sort.sortField === sortValue.field
    );

    const sortText = `Sort ${_.startCase(_.camelCase(temp?.name))} : ${
      sortValue.direction === SortDirection.ASCENDING
        ? temp?.ascText
        : temp?.descText
    }`;
    return (
      temp && (
        <FilterChip
          filterText={sortText}
          onClear={() => {
            dispatch(updateSortField(initialSort));
            dispatch(updateInitialSortField(initialSort));
            dispatch(updateFiltersActive(false));
          }}
        />
      )
    );
  }
};

const StringFilterChip = (props: { stringFilter: StringInputItem }) => {
  const { stringFilter } = props;
  const stringFilterValues = [];
  if (stringFilter) {
    Object.entries(stringFilter)
      .filter(([_, v]) => v.length > 0)
      .forEach(([k, v]) => stringFilterValues.push([k, `${k}: ${v}`]));

    if (stringFilterValues.length) {
      return stringFilterValues?.map(([key, value], i) => (
        <FilterChip
          key={i}
          filterText={value}
          onClear={() => {
            dispatch(
              updateStringInputItems({
                value: '',
                key: key,
              })
            );
            dispatch(updateFiltersActive(false));
          }}
        />
      ));
    }
  }
  return null;
};

const ListFilterChip = (props: {
  listFilter: ListInputItem;
  openFilters?: () => void;
}) => {
  const { listFilter, openFilters } = props;

  const openFiltersPress = () => {
    dispatch(updateFiltersActive(false));
    openFilters?.();
  };

  if (listFilter) {
    const listFilterValues = Object.entries(listFilter).filter(([_, v]) =>
      v?.some((s) => s.selected && s?.id !== 'all')
    );

    if (listFilterValues.length) {
      return listFilterValues?.map(([key, value], i) => (
        <FilterChip
          key={i}
          filterText={key}
          onPress={openFiltersPress}
          onClear={() => {
            const newValue = value.map((item) => ({
              ...item,
              selected: false,
            }));
            dispatch(
              updateListInputItem({
                value: newValue,
                key: key,
              })
            );
            dispatch(updateFiltersActive(false));
          }}
        />
      ));
    }
  }

  return null;
};

interface AppliedFiltersViewProps extends FilterCommonProps {
  openFilters: (filter: FilterSelectionItemOptions) => void;
}

export const AppliedFiltersView: React.FC<AppliedFiltersViewProps> = ({
  hideFilters,
  screen,
  openFilters,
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
          value.isDefault !== sortFilter.direction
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
                dateRange.endDate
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
          <FilterItemChip key={index} {...item} />
        ))}
      </ScrollView>
    </View>
  );
};

interface FilterItemChipProps {
  text: string;
  onOpen: () => void;
  onClear: () => void;
}

const FilterItemChip: React.FC<FilterItemChipProps> = ({
  text,
  onOpen,
  onClear,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.mH4,
        globalStyles.pV4,
        globalStyles.pH8,
        globalStyles.mV8,
        {
          backgroundColor: colors['lightTheme'].white,
          borderRadius: 50,
          borderWidth: 1,
          borderColor: colors['lightTheme'].black,
        },
      ]}
    >
      <TouchableOpacity onPress={onOpen}>
        <Text
          style={[
            {
              color: colors['lightTheme'].black,
            },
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
