import React, { useEffect, useMemo } from 'react';
import { TouchableOpacity } from '../../common';
import { isEmpty, isUndefined } from 'lodash';
import {
  FilterRoute,
  FiltersPayload,
  ListFilterKey,
} from '@zonofi/zono-money-store';
import { countSelectedListFilter, hasSelectedSort } from './helpers';
import { useUrlDateRange } from '../../hooks';
import { showDateFilter } from '../../helper';

interface FilterLeftSectionProps {
  currentIndex: number;
  setCurrentIndex: (val: number) => void;
  filters: FiltersPayload;
  route?: FilterRoute;
  filterPage?: string;
}

export const FilterLeftSection: React.FC<FilterLeftSectionProps> = ({
  currentIndex,
  setCurrentIndex,
  filters,
  route,
  filterPage,
}) => {
  const { sortOptions = {}, listFilter = {}, treeFilter = {} } = filters;
  const { dateRangeFromUrl } = useUrlDateRange();

  const hasSortFilters = useMemo(() => !isEmpty(sortOptions), [sortOptions]);
  const hasDateRangeFilter = useMemo(
    () => !isUndefined(dateRangeFromUrl),
    [dateRangeFromUrl]
  );

  const allFilters = useMemo(() => {
    const filters: string[] = [
      ...Object.keys(listFilter),
      ...Object.keys(treeFilter),
    ];

    if (hasDateRangeFilter && showDateFilter(route as FilterRoute)) {
      filters.push('DateRange');
    }
    return filters;
  }, [listFilter, treeFilter, hasDateRangeFilter]);

  useEffect(() => {
    const filters = [...allFilters];
    if (hasSortFilters) {
      filters.unshift('Sort');
    }
    const index = filters.findIndex((filter) => filter === filterPage);
    setCurrentIndex(index === -1 ? 0 : index);
  }, [filterPage, hasSortFilters]);

  return (
    <div className="filter-modal-left-box">
      {hasSortFilters && (
        <TouchableOpacity
          onPress={() => setCurrentIndex(0)}
          className={`filter-modal-left-box-item ${
            currentIndex === 0 ? 'selected-item-bg' : ''
          }`}
        >
          <span
            className={`filter-modal-left-box-text ${
              currentIndex === 0 ? 'selected-item-text' : ''
            } font-semibold`}
          >
            Sort
          </span>
          {hasSelectedSort(sortOptions) > 0 && (
            <div className="selected-count font-semibold">
              {hasSelectedSort(sortOptions)}
            </div>
          )}
        </TouchableOpacity>
      )}
      {allFilters?.length > 0 && (
        <div className="filter-modal-left-box-selected">
          <span className="filter-modal-left-box--filter-text font-semibold">
            {'FILTER'}
          </span>
        </div>
      )}
      {allFilters?.map((item, index) => {
        const idx = hasSortFilters ? index + 1 : index;
        const isActive = currentIndex === idx;
        return (
          <TouchableOpacity
            key={item}
            onPress={() => setCurrentIndex(index)}
            className={`filter-modal-left-box-item ${
              isActive ? 'selected-item-bg' : ''
            }`}
          >
            <span
              className={`filter-modal-left-box-text ${
                isActive ? 'selected-item-text' : ''
              } font-semibold`}
            >
              {item}
            </span>
            {countSelectedListFilter(listFilter, item as ListFilterKey) > 0 && (
              <div className="selected-count font-semibold">
                {countSelectedListFilter(listFilter, item as ListFilterKey)}
              </div>
            )}
          </TouchableOpacity>
        );
      })}
    </div>
  );
};
