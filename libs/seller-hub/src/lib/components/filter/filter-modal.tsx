import React, { useEffect, useState } from 'react';
import './filter-modal.scss';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import { View, Text, TouchableOpacity } from '../../common';
import { Divider } from '../divider';
import { DividerColorVariant } from '../../constants';
import { CommonButton } from '../button';
import {
  applyFiltersByRoute,
  clearAppliedFilters,
  DateRangeState,
  dispatch,
  FilterRoute,
} from '@zonofi/zono-money-store';
import { FilterLeftSection } from './filter-left-section';
import { FilterRightSection } from './filter-right-section';
import { useInitializeFilters, useUrlDateRange } from '../../hooks';

interface FilterModalInterface {
  onClose: () => void;
  open: boolean;
  route: FilterRoute;
  openAtIndex?: number;
}

export const FilterModal: React.FC<FilterModalInterface> = ({
  open,
  onClose,
  route,
  openAtIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(openAtIndex);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const { filters, onUpdateFilter, hasSelectedFilters } = useInitializeFilters({
    route,
    open,
  });

  const { updateRange } = useUrlDateRange();

  useEffect(() => {
    if (open) setCurrentIndex(openAtIndex);
  }, [open, openAtIndex]);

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
                {'Close'}
              </Text>
            </TouchableOpacity>
            <Text className="filter-modal__heading-text font-semibold">
              {'Filter'}
            </Text>
            <TouchableOpacity
              onPress={() => dispatch(clearAppliedFilters({ route }))}
            >
              <Text className="filter-modal__heading-subtext font-semibold">
                {'Clear All'}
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
              route={route}
            />
            {/* Divider */}
            <View className="filter-modal-left-box-divider" />

            {/* Right Panel */}
            <FilterRightSection
              currentIndex={currentIndex}
              filters={filters}
              onUpdateFilter={onUpdateFilter}
              dateRangeSelection={dateRangeSelection}
              setDateRangeSelection={setDateRangeSelection}
              route={route}
            />
          </View>
        </View>
        <View className="apply-button-view">
          <CommonButton
            text="Apply Filter"
            onPress={() => {
              if (
                dateRangeSelection?.startDate &&
                dateRangeSelection?.endDate
              ) {
                updateRange(dateRangeSelection);
              }
              dispatch(applyFiltersByRoute({ route }));
              onClose();
            }}
            spinnerStyle="apply-button-view-spinner"
            loading={false}
            spinnerColor="white"
            disabled={
              !(
                hasSelectedFilters ||
                (dateRangeSelection?.startDate && dateRangeSelection?.endDate)
              )
            }
          />
        </View>
      </Box>
    </SwipeableDrawer>
  );
};
