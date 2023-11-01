import {
  ListInputItemOptions,
  StringInputItemOptions,
  getFilters,
  store,
} from '@zonofi/seller-rtk-store';
import { FilterString } from './filter-string';
import { FilterList } from './filter-list';
import { globalStyles } from '../styles';
import { SortField, SortFilter } from '../constants';
import { FilterSort } from './filter-sort';
import PagerView from 'react-native-pager-view';
import { Ref, forwardRef, useMemo } from 'react';
import _ from 'lodash';

interface FilterViewProps {
  stringInputItemOptions: StringInputItemOptions[];
  listInputItemOptions: ListInputItemOptions[];
  sortFilters: SortFilter[];
}

export const FilterView = forwardRef(
  (props: FilterViewProps, ref: Ref<PagerView>) => {
    const filterInputs = getFilters(store.getState());

    const { listInputItemOptions, sortFilters, stringInputItemOptions } = props;

    const filteredListInputOptions = listInputItemOptions.filter(
      (val) => !_.isUndefined(filterInputs.listInputItem[val])
    );

    const pages = useMemo(() => {
      const filters = [];

      if (!_.isEmpty(sortFilters)) {
        filters.push(<FilterSort sortFilters={sortFilters} />);
      }

      if (!_.isEmpty(stringInputItemOptions)) {
        filters.push(
          ...stringInputItemOptions.map((val) => (
            <FilterString key={val} stringInputKey={val} />
          ))
        );
      }

      if (!_.isEmpty(filteredListInputOptions)) {
        filters.push(
          ...filteredListInputOptions.map((val) => (
            <FilterList key={val} listInputKey={val} />
          ))
        );
      }

      return filters;
    }, [
      listInputItemOptions,
      stringInputItemOptions,
      sortFilters,
      filteredListInputOptions,
    ]);

    return (
      <PagerView
        style={[globalStyles.flex60Percent, globalStyles.mH12]}
        initialPage={0}
        ref={ref}
        orientation="vertical"
        scrollEnabled={false}
      >
        {pages}
      </PagerView>
    );
  }
);
