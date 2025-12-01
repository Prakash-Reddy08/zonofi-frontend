import React, { useState } from 'react';
import './filter-modal.scss';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import { TouchableOpacity } from '../../common';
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
  filterPage?: string;
  dateSelectionMode?: 'date' | 'dateRange' | undefined;
}

export const FilterModal: React.FC<FilterModalInterface> = ({
  open,
  onClose,
  route,
  filterPage,
  dateSelectionMode = 'dateRange',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dateRangeSelection, setDateRangeSelection] =
    useState<DateRangeState | null>(null);

  const { filters, onUpdateFilter, hasSelectedFilters } = useInitializeFilters({
    route,
    open,
  });

  const { updateRange } = useUrlDateRange();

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
        <div className="filter-modal__contents">
          <div className="filter-modal__container-header">
            <TouchableOpacity onPress={onClose}>
              <span className="filter-modal__heading-subtext font-semibold">
                {'Close'}
              </span>
            </TouchableOpacity>
            <span className="filter-modal__heading-text font-semibold">
              {'Filter'}
            </span>
            <TouchableOpacity
              onPress={() => dispatch(clearAppliedFilters({ route }))}
            >
              <span className="filter-modal__heading-subtext font-semibold">
                {'Clear All'}
              </span>
            </TouchableOpacity>
          </div>

          <Divider colorVariant={DividerColorVariant.SECONDARY} />

          {/* Filter Body */}
          <div className="filter-modal__container-view">
            {/* Left Panel */}
            <FilterLeftSection
              currentIndex={currentIndex}
              setCurrentIndex={setCurrentIndex}
              filters={filters}
              route={route}
              filterPage={filterPage}
            />
            {/* Divider */}
            <div className="filter-modal-left-box-divider" />

            {/* Right Panel */}
            <FilterRightSection
              currentIndex={currentIndex}
              filters={filters}
              onUpdateFilter={onUpdateFilter}
              dateRangeSelection={dateRangeSelection}
              setDateRangeSelection={setDateRangeSelection}
              route={route}
              dateSelectionMode={dateSelectionMode}
            />
          </div>
        </div>
        <div className="apply-button-view">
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
        </div>
      </Box>
    </SwipeableDrawer>
  );
};
