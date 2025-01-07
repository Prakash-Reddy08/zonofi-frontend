import {
  ListInputItemOptions,
  StringInputItemOptions,
  TreeInputItemOptions,
  getFilters,
  store,
} from '@zonofi/seller-rtk-store';
import { FilterString } from './filter-string';
import { FilterList } from './filter-list';
import { globalStyles } from '../styles';
import { SortFilter } from '../constants';
import { FilterSort } from './filter-sort';
import PagerView from 'react-native-pager-view';
import { Ref, forwardRef, useMemo } from 'react';
import { isEmpty, isUndefined } from 'lodash';
import { SearchFilterList } from './search-filter-list';
import { View } from 'react-native';
import { RecursiveTreeList } from './recursive-tree-list';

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
