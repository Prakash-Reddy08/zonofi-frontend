import {
  ListFilterItem,
  ListFilterKeys,
  ListInputItemOptions,
  SectionFilterInputItem,
  SectionFilterKeys,
  StringInputItemOptions,
  TreeFilterInputItem,
  TreeFilterKeys,
  TreeInputItemOptions,
  dispatch,
  getFilters,
  getMobileFilterByScreen,
  store,
  updateMobileFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FilterString } from './filter-string';
import { FilterList, ListFilterView } from './filter-list';
import { globalStyles } from '../styles';
import { SortFilter } from '../constants';
import { FilterSort } from './filter-sort';
import PagerView from 'react-native-pager-view';
import { ReactNode, Ref, forwardRef, useMemo } from 'react';
import { isEmpty, isUndefined } from 'lodash';
import { SearchFilterList } from './search-filter-list';
import { View } from 'react-native';
import { RecursiveTreeList, TreeFilterView } from './recursive-tree-list';
import { FilterCommonProps } from './interface';
import { FiltersLoader } from './filter-loader';
import { SectionListFilterView } from './filter-section-list';

interface FilterViewProps {
  stringInputItemOptions: StringInputItemOptions[];
  listInputItemOptions: ListInputItemOptions[];
  searchListInputItemOptions: ListInputItemOptions[];
  sortFilters: SortFilter[];
  onSearch?: (searchKey: string) => void;
  currentPageIndex?: number;
  treeInputItemOptions?: TreeInputItemOptions[];
}

export const FilterView = forwardRef(
  (props: FilterViewProps, ref: Ref<PagerView>) => {
    const filterInputs = getFilters(store.getState());

    const {
      listInputItemOptions = [],
      searchListInputItemOptions = [],
      sortFilters,
      stringInputItemOptions = [],
      onSearch,
      currentPageIndex,
      treeInputItemOptions = [],
    } = props;

    const filteredListInputOptions = listInputItemOptions?.filter(
      (val) => !isUndefined(filterInputs.listInputItem?.[val])
    );
    const filteredTreeInputOptions = treeInputItemOptions?.filter(
      (val) => !isUndefined(filterInputs.treeInputItem?.[val])
    );

    const pages = useMemo(() => {
      const filters = [];

      if (!isEmpty(sortFilters)) {
        filters.push(<FilterSort sortFilters={sortFilters} />);
      }

      if (!isEmpty(stringInputItemOptions)) {
        filters.push(
          ...stringInputItemOptions.map((val) => (
            <FilterString key={val} stringInputKey={val} />
          ))
        );
      }

      if (!isEmpty(filteredListInputOptions)) {
        filters.push(
          ...filteredListInputOptions.map((val) => (
            <FilterList key={val} listInputKey={val} />
          ))
        );
      }

      if (!isEmpty(filteredTreeInputOptions)) {
        filters.push(
          ...filteredTreeInputOptions.map((val) => (
            <RecursiveTreeList key={val} treeInputKey={val} />
          ))
        );
      }

      if (!isEmpty(searchListInputItemOptions)) {
        filters.push(
          ...searchListInputItemOptions.map((val) => (
            <SearchFilterList
              key={val}
              listInputKey={val}
              onSearch={onSearch}
            />
          ))
        );
      }

      return filters;
    }, [
      stringInputItemOptions,
      sortFilters,
      filteredListInputOptions,
      searchListInputItemOptions,
      filteredTreeInputOptions,
    ]);
    const currentPage = useMemo(
      () => pages?.find((_, index) => index === currentPageIndex),
      [pages, currentPageIndex]
    );

    return (
      // <PagerView
      //   style={[globalStyles.flex60Percent, globalStyles.mH12]}
      //   initialPage={0}
      //   ref={ref}
      //   orientation="vertical"
      //   scrollEnabled={false}
      //   useNext={false}
      // >
      <View style={[globalStyles.flex60Percent, globalStyles.mH12]}>
        {Boolean(currentPage) && currentPage}
      </View>
      // </PagerView>
    );
  }
);

interface FilterDataViewProps extends FilterCommonProps {
  currentPageIndex: number;
}

export const FilterDataView: React.FC<FilterDataViewProps> = ({
  screen,
  currentPageIndex,
}) => {
  const { filters, loading } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};
  const { listFilter, sectionFilter, treeFilter } = filters || {};
  const filteredListFilters = Object.entries(listFilter || {}).filter(
    ([_, { value }]) => !isUndefined(value) && !isEmpty(value)
  );
  const filteredSectionFilters = Object.entries(sectionFilter || {}).filter(
    ([_, { value }]) => !isUndefined(value) && !isEmpty(value)
  );
  const filteredTreeFilters = Object.entries(treeFilter || {}).filter(
    ([_, { value }]) => !isUndefined(value) && !isEmpty(value)
  );

  const onListItemPress = (filterId: ListFilterKeys, state: ListFilterItem) => {
    const currentFilter = {
      ...listFilter,
      [filterId]: state,
    };
    dispatch(
      updateMobileFiltersByScreen({
        screen: screen,
        filter: { ...filters, listFilter: currentFilter },
      })
    );
  };

  const onSectionItemPress = (
    filterId: SectionFilterKeys,
    state: SectionFilterInputItem
  ) => {
    const currentFilter = {
      ...sectionFilter,
      [filterId]: state,
    };
    dispatch(
      updateMobileFiltersByScreen({
        screen: screen,
        filter: { ...filters, sectionFilter: currentFilter },
      })
    );
  };

  const onTreeItemPress = (
    filterId: TreeFilterKeys,
    state: TreeFilterInputItem
  ) => {
    const currentFilter = {
      ...treeFilter,
      [filterId]: state,
    };
    dispatch(
      updateMobileFiltersByScreen({
        screen: screen,
        filter: { ...filters, treeFilter: currentFilter },
      })
    );
  };

  const pages: ReactNode[] = useMemo(() => {
    const filterPages: ReactNode[] = [];

    filteredListFilters.forEach(([filterKey, item]) =>
      filterPages.push(
        <ListFilterView
          {...item}
          filterKey={filterKey as ListFilterKeys}
          onItemPress={onListItemPress}
        />
      )
    );

    filteredSectionFilters.forEach(([filterKey, item]) =>
      filterPages.push(
        <SectionListFilterView
          {...item}
          filterKey={filterKey as SectionFilterKeys}
          onItemPress={onSectionItemPress}
        />
      )
    );

    filteredTreeFilters.forEach(([filterKey, item]) =>
      filterPages.push(
        <TreeFilterView
          {...item}
          filterKey={filterKey as TreeFilterKeys}
          onItemPress={onTreeItemPress}
        />
      )
    );

    return filterPages;
  }, [filteredListFilters, filteredSectionFilters, filteredTreeFilters]);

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
