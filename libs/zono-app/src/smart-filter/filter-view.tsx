import {
  DateRangeFilterItem,
  ListFilterItem,
  ListFilterKeys,
  SectionFilterInputItem,
  SectionFilterKeys,
  SortFilterInput,
  TreeFilterInputItem,
  TreeFilterKeys,
  getMobileFilterByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ListFilter } from './list-filter';
import { globalStyles } from '../styles';
import { SortFilter } from './sort-filter';
import { ReactNode, useCallback, useMemo } from 'react';
import { isEmpty } from 'lodash';
import { View } from 'react-native';
import { TreeFilter } from './tree-filter';
import { FilterCommonProps } from './interface';
import { FiltersLoader } from './filter-loader';
import { SectionListFilter } from './section-list-filter';
import { getCleanedFiltersData, updateFilterItem } from './helper';
import { FilterSelectionItemOptions } from '../types';
import { DateRangeFilter } from './date-range-filter';

interface FilterViewProps extends FilterCommonProps {
  currentPageIndex: number;
}

export const FilterView: React.FC<FilterViewProps> = ({
  screen,
  currentPageIndex,
  hideFilters = [],
}) => {
  const { filters = {}, loading } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};
  const {
    listFilter = {},
    sectionFilter = {},
    treeFilter = {},
    sortFilter = {},
    dateRange,
  } = getCleanedFiltersData(filters, hideFilters);

  const onItemPress = useCallback(
    (
      updateKey: FilterSelectionItemOptions,
      state:
        | boolean
        | ListFilterItem
        | SectionFilterInputItem
        | TreeFilterInputItem
        | SortFilterInput
        | DateRangeFilterItem
    ) => {
      updateFilterItem(screen, filters, updateKey, state);
    },
    [filters, screen]
  );

  const pages: ReactNode[] = useMemo(() => {
    const filterPages: ReactNode[] = [];

    if (!isEmpty(sortFilter)) {
      filterPages.push(
        <SortFilter data={sortFilter} onItemPress={onItemPress} />
      );
    }

    Object.entries(treeFilter).forEach(([filterKey, item]) =>
      filterPages.push(
        <TreeFilter
          {...item}
          filterKey={filterKey as TreeFilterKeys}
          onItemPress={onItemPress}
        />
      )
    );

    Object.entries(listFilter).forEach(([filterKey, item]) =>
      filterPages.push(
        <ListFilter
          {...item}
          filterKey={filterKey as ListFilterKeys}
          onItemPress={onItemPress}
        />
      )
    );

    Object.entries(sectionFilter).forEach(([filterKey, item]) =>
      filterPages.push(
        <SectionListFilter
          {...item}
          filterKey={filterKey as SectionFilterKeys}
          onItemPress={onItemPress}
        />
      )
    );

    if (dateRange) {
      filterPages.push(
        <DateRangeFilter data={dateRange} onItemPress={onItemPress} />
      );
    }

    return filterPages;
  }, [
    dateRange,
    listFilter,
    onItemPress,
    sectionFilter,
    sortFilter,
    treeFilter,
  ]);

  const currentPage = useMemo(
    () => pages?.[currentPageIndex],
    [pages, currentPageIndex]
  );

  return (
    <View style={[globalStyles.flex60Percent, globalStyles.mH12]}>
      {loading ? (
        <View style={[globalStyles.mV12]}>
          <FiltersLoader count={10} width={0.5} />
        </View>
      ) : (
        currentPage
      )}
    </View>
  );
};
