import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  ListFilterKeys,
  ListInputItemOptions,
  SectionFilterKeys,
  StringInputItemOptions,
  TreeFilterKeys,
  TreeInputItemOptions,
  getFilters,
  getMobileFilterByScreen,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { Strings } from '../constants';
import { FilterSelectionSortItem } from './filter-selection-sort-item';
import { FilterSelectionItem, SelectFilterItem } from './filter-selection-item';
import { Text } from '../common';
import { FilterCommonProps } from './interface';
import { FiltersLoader } from './filter-loader';
import { getCleanedFiltersData } from './helper';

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
}

export const FilterSideView: React.FC<FilterSideViewProps> = ({
  screen,
  onPressOption,
  selectedFilter,
}) => {
  const { loading, filters = {} } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};

  const {
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
  } = getCleanedFiltersData(filters);

  const allFilters = [
    ...Object.keys(listFilter),
    ...Object.keys(sectionFilter),
    ...Object.keys(treeFilter),
  ] as (ListFilterKeys | SectionFilterKeys | TreeFilterKeys)[];

  const onSelectFilter = (index: number) => {
    onPressOption(index);
  };

  const renderItem = React.useCallback(
    ({
      item,
      index,
    }: {
      item: ListFilterKeys | SectionFilterKeys | TreeFilterKeys;
      index: number;
    }) => {
      return (
        <SelectFilterItem
          // hideSort={false}
          key={index}
          index={index}
          screen={screen}
          item={item}
          onPress={() => {
            onSelectFilter(index);
            // if (hideSort) {
            //   onPressOption(index);
            //   if (selectedFilter !== index) {
            //     setSelectedFilter(index);
            //   }
            // } else {
            //   onPressOption(index + 1);
            //   if (selectedFilter !== index + 1) {
            //     setSelectedFilter(index + 1);
            //   }
            // }
          }}
          selectedFilter={selectedFilter}
        />
      );
    },
    [selectedFilter]
  );

  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex45Percent]}>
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
