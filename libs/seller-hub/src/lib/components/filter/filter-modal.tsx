import React, { useEffect, useState } from 'react';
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
  FiltersPayload,
  getFilterByRoute,
  updateFiltersByRoute,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { SORT_FILTERS } from './sort-filters';
import { FilterLeftSection } from './filter-left-section';
import { FilterRightSection } from './filter-right-section';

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

  const { filters } = useAppSelector(getFilterByRoute(route));
  const { sortOptions = {} } = filters;

  useEffect(() => {
    if (open && isEmpty(sortOptions)) initializeStaticFilters();
  }, [open]);

  const onUpdateFilter = (filter: FiltersPayload) => {
    dispatch(updateFiltersByRoute({ route, filter }));
  };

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
            <FilterLeftSection
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
              filters={filters}
            />
            {/* Divider */}
            <View className="filter-modal-left-box-divider" />

            {/* Right Panel */}
            <FilterRightSection
              currentIndex={currentIndex}
              filters={filters}
              onUpdateFilter={onUpdateFilter}
            />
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
