import React, { ReactNode, useEffect, useMemo, useState } from 'react';
import './filter-modal.scss';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import { View, Text, TouchableOpacity } from '../../common';
import { Divider } from '../divider';
import { DividerColorVariant } from '../../constants';
import { isEmpty } from 'lodash';
import { CommonButton } from '../button';
import {
  applyFiltersByRoute,
  clearAppliedFilters,
  dispatch,
  FilterRoute,
  getFilterByRoute,
  ListFilterKey,
  ListFiltersMap,
  SortDirection,
  SortOption,
  SortOptionsMap,
  updateFiltersByRoute,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { SortItem } from './sort-item';
import { ListFilterItem } from './list-filter-item';
import { SORT_FILTERS } from './sort-filters';

interface FilterModalInterface {
  onClose: () => void;
  open: boolean;
  route: FilterRoute;
}

export const FilterModal: React.FC<FilterModalInterface> = ({
  open,
  onClose,
  route,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const initializeStaticFilters = () => {
    const sortOptions = SORT_FILTERS[route];
    dispatch(
      updateFiltersByRoute({ loading: false, route, filter: { sortOptions } })
    );
  };

  const { filters: dynamicFilters } = useAppSelector(getFilterByRoute(route));
  const { sortOptions = {}, listFilter = {} } = dynamicFilters;

  useEffect(() => {
    if (open && isEmpty(sortOptions)) initializeStaticFilters();
  }, [open]);

  const hasSortFilters = useMemo(() => !isEmpty(sortOptions), [sortOptions]);

  const allFilters = useMemo(() => Object.keys(listFilter), [listFilter]);

  const onSortItemPress = (itemId: string, direction: SortDirection) => {
    const updatedSort = Object.fromEntries(
      Object.entries(sortOptions).map(([key, sortValue]) => {
        if (itemId === key) {
          return [key, { ...sortValue, selected: direction } as SortOption];
        } else return [key, { ...sortValue, selected: false } as SortOption];
      })
    ) as SortOptionsMap;
    dispatch(
      updateFiltersByRoute({ route, filter: { sortOptions: updatedSort } })
    );
  };

  const onFilterItemPress = (filterKey: ListFilterKey, itemId: string) => {
    const filters = { ...(listFilter?.[filterKey] || {}) };
    if (filters) {
      const { multiSelect = false, values = [] } = filters;
      const updatedData = values.map((x) => {
        if (x.id === itemId) {
          return { ...x, selected: !x.selected };
        } else {
          if (multiSelect) return x;
          else return { ...x, selected: false };
        }
      });
      filters.values = updatedData;
    }
    const updatedFilters: Partial<ListFiltersMap> = {
      ...listFilter,
      [filterKey]: filters,
    };
    dispatch(
      updateFiltersByRoute({ route, filter: { listFilter: updatedFilters } })
    );
  };

  const pages: ReactNode[] = useMemo(() => {
    const filterPages: ReactNode[] = [];

    if (!isEmpty(sortOptions)) {
      filterPages.push(
        <SortItem sortOptions={sortOptions} onItemPress={onSortItemPress} />
      );
    }

    Object.entries(listFilter).forEach(([filterKey, data]) => {
      filterPages.push(
        <ListFilterItem
          filterKey={filterKey as ListFilterKey}
          data={data}
          onItemPress={(id) =>
            onFilterItemPress(filterKey as ListFilterKey, id)
          }
        />
      );
    });

    return filterPages;
  }, [listFilter, sortOptions]);

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen={true}
      PaperProps={{ className: 'filter-modal__drawer' }}
    >
      <Box className="filter-modal__container">
        {/* Header */}
        <View className="filter-modal__contents">
          <View className="filter-modal__container-header">
            <TouchableOpacity onPress={onClose}>
              <Text className="filter-modal__heading-subtext font-semibold">
                Close
              </Text>
            </TouchableOpacity>
            <Text className="filter-modal__heading-text font-semibold">
              Filter
            </Text>
            <TouchableOpacity
              onPress={() => {
                dispatch(clearAppliedFilters({ route }));
              }}
            >
              <Text className="filter-modal__heading-subtext font-semibold">
                Clear All
              </Text>
            </TouchableOpacity>
          </View>

          <Divider colorVariant={DividerColorVariant.SECONDARY} />

          {/* Filter Body */}
          <View className="filter-modal__container-view">
            {/* Left Panel */}
            <View className="filter-modal-left-box">
              {hasSortFilters && (
                <TouchableOpacity
                  onPress={() => setCurrentIndex(0)}
                  className={`filter-modal-left-box-item ${
                    currentIndex === 0 ? 'selected-item-bg' : ''
                  }`}
                >
                  <Text
                    className={`filter-modal-left-box-text ${
                      currentIndex === 0 ? 'selected-item-text' : ''
                    } font-semibold`}
                  >
                    Sort
                  </Text>
                </TouchableOpacity>
              )}

              <View className="filter-modal-left-box-selected">
                <Text className="filter-modal-left-box--filter-text font-semibold">
                  FILTER
                </Text>
              </View>

              {allFilters.map((item, index) => {
                const updatedIndex = hasSortFilters ? index + 1 : index;
                const isActive = currentIndex === updatedIndex;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setCurrentIndex(updatedIndex)}
                    className={`filter-modal-left-box-item ${
                      isActive ? 'selected-item-bg' : ''
                    }`}
                  >
                    <Text
                      className={`filter-modal-left-box-text ${
                        isActive ? 'selected-item-text' : ''
                      } font-semibold`}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Divider */}
            <View className="filter-modal-left-box-divider" />

            {/* Right Panel */}
            <View className="filter-modal-right-box">
              {pages[currentIndex]}
            </View>
          </View>
        </View>
        <View className="apply-button-view">
          <CommonButton
            text="Apply Filter"
            onPress={() => {
              dispatch(applyFiltersByRoute({ route }));
              onClose();
            }}
            spinnerStyle="apply-button-view-spinner"
            loading={false}
            spinnerColor={'white'}
          />
        </View>
      </Box>
    </SwipeableDrawer>
  );
};
