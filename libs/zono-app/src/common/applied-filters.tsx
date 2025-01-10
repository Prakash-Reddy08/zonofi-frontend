import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import React from 'react';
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
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import {
  InitialSortValues,
  SortDirection,
  SortField,
  SortFilters,
} from '../constants';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Text } from './text';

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
            console.log('oldValue => ', value);
            const newValue = value.map((item) => ({
              ...item,
              selected: false,
            }));
            console.log('newValue => ', newValue);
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
