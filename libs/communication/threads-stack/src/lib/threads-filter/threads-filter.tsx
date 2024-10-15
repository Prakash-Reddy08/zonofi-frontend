import React, { useContext } from 'react';
import Popover from '@mui/material/Popover';
import IconButton from '@mui/material/IconButton';
import Tabs from '@mui/material/Tabs';
import './threads-filter.scss';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Skeleton } from '@mui/material';
import { useThreadsFilter } from './hooks/useThreadsFilter';
import { isNull } from 'lodash';
import { ThreadsAppliedFitlers } from '@zonofi/seller-rtk-store';

interface ThreadsFilterProps {
  onApplyFilter: (appliedFilters: ThreadsAppliedFitlers) => any;
  applyingFilter: boolean;
}

export const ThreadsFilter: React.FC<ThreadsFilterProps> = ({
  onApplyFilter,
  applyingFilter,
}) => {
  const { theme } = useContext(ThemeContext);
  const {
    id,
    open,
    tabs,
    anchorEl,
    renderFilters,
    handleClick,
    handleClose,
    listThreadFiltersResponse,
    selectedFilterTab,
    handleChange,
    onClearFilter,
    appliedFilters,
    initialState,
  } = useThreadsFilter();

  return (
    <div className="threads-filter">
      <IconButton
        aria-describedby={id}
        onClick={handleClick}
        className="threads-filter-icon-btn"
      >
        <CustomSvg
          svg={SHARED_SVGS.FilterNew}
          colors={
            open
              ? {
                  fill: '#34a7e8',
                }
              : {
                  fill: '#808285',
                }
          }
          className={`threads-filter-icon ${
            open ? 'threads-filter-icon-active' : ''
          }`}
        />
      </IconButton>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <div className="threads-filter-popup">
          <div
            className="threads-filter-header comms-font-size-regular"
            style={{ ...theme.fontConfig.semiBold }}
          >
            <span>Filters</span>
            <span
              className="threads-filter-clear"
              onClick={() => {
                onClearFilter();
                onApplyFilter(initialState);
              }}
            >
              Clear Filter
            </span>
          </div>
          {/* Tabs Start */}
          {listThreadFiltersResponse?.isLoading ? (
            <div className="threads-filter-tabs-loading">
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 20 }}
                width={65}
              />
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 20 }}
                width={65}
              />
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 20 }}
                width={65}
              />
            </div>
          ) : tabs?.length !== 0 ? (
            <Tabs
              value={selectedFilterTab}
              onChange={handleChange}
              className="threads-filter-tabs"
            >
              {tabs}
            </Tabs>
          ) : null}
          {/* Tabs End */}
          {/* Filter List Start */}
          {listThreadFiltersResponse?.isLoading ? (
            <div className="threads-filter-tab-loading">
              {Array.from(Array(8).keys()).map((row, index) => (
                <div className="threads-filter-tab-list-item">
                  <Skeleton
                    animation="wave"
                    variant="rounded"
                    width={20}
                    height={20}
                  />
                  <Skeleton
                    animation="wave"
                    variant="text"
                    sx={{ fontSize: 14 }}
                    width={220}
                  />
                </div>
              ))}
            </div>
          ) : tabs?.length === 0 ? (
            <div className="threads-filter-empty-popup">
              <span
                style={{ ...theme.fontConfig.regular }}
                className="comms-font-size-regular"
              >
                No Filters found
              </span>
            </div>
          ) : (
            <div className="threads-filter-list">{renderFilters()}</div>
          )}
          {/* Filter List End */}
          {tabs?.length !== 0 && !isNull(renderFilters()) && (
            <div
              className={`threads-filter-apply-btn ${
                applyingFilter ? 'threads-filter-apply-btn-loading' : ''
              } `}
              onClick={() => {
                !applyingFilter ? onApplyFilter(appliedFilters) : {};
              }}
            >
              <span
                className="comms-font-size-regular"
                style={theme.fontConfig.semiBold}
              >
                {applyingFilter ? 'Applying...' : 'Apply Filters'}
              </span>
            </div>
          )}
        </div>
      </Popover>
    </div>
  );
};
