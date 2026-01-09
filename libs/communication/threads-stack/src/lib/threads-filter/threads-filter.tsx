import React, { useContext } from 'react';
import Popover from '@mui/material/Popover';
import IconButton from '@mui/material/IconButton';
import Tabs from '@mui/material/Tabs';
import './threads-filter.scss';
import { CustomSvg, SHARED_SVGS, ThemeContext, Tooltip } from '@zonofi/shared';
import { Box, Divider, Skeleton } from '@mui/material';
import { useThreadsFilter } from './hooks/useThreadsFilter';
import { isNull } from 'lodash';

export const ThreadsFilter: React.FC = () => {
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
    onApplyFilter,
    applyThreadFilterResponse,
  } = useThreadsFilter();

  const [isFilterIconHover, setIsFilterIconHover] = React.useState(false);

  return (
    <div className="threads-filter">
      <Tooltip title="Filter" arrow>
        <IconButton
          aria-describedby={id}
          onClick={handleClick}
          className="threads-filter-icon-btn"
          onMouseEnter={() => setIsFilterIconHover(true)}
          onMouseLeave={() => setIsFilterIconHover(false)}
        >
          <CustomSvg
            svg={SHARED_SVGS.FilterNew}
            colors={{
              fill: open || isFilterIconHover ? '#33A7E8' : '#454545',
            }}
            className={`threads-filter-icon ${open ? 'threads-filter-icon-active' : ''}`}
          />
        </IconButton>
      </Tooltip>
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
            style={{ ...theme.fontConfig.semiBold, fontWeight: 500 }}
          >
            <span
              className="thread-filter-header-name"
              style={{ ...theme.fontConfig.semiBold, fontWeight: 500 }}
            >
              Filters
            </span>
            <span
              className="threads-filter-clear"
              onClick={() => {
                onClearFilter();
              }}
            >
              <img
                src={SHARED_SVGS?.CrossIcon}
                alt="close Icon"
                color="#fff"
                width={16}
                height={16}
              />
            </span>
          </div>
          {/* Tabs Start */}
          <div className="thread-tabs-and-filters">
            {listThreadFiltersResponse?.isLoading ? (
              <div className="threads-filter-tabs-loading">
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 20 }}
                  width={100}
                />
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 20 }}
                  width={100}
                />
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 20 }}
                  width={100}
                />
              </div>
            ) : tabs?.length !== 0 ? (
              <div style={{ minWidth: 180 }}>
                <Tabs
                  value={selectedFilterTab}
                  onChange={handleChange}
                  orientation="vertical"
                  sx={{
                    '& .MuiTabs-indicator': {
                      display: 'none',
                    },
                  }}
                >
                  {tabs}
                </Tabs>
              </div>
            ) : null}
            <Box
              sx={{
                width: '1px',
                backgroundColor: '#d9d9d9',
                height: '441px',
                margin: '0px 0',
                alignSelf: 'center',
              }}
            />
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
            {/* {tabs?.length !== 0 && !isNull(renderFilters()) && (
              <div
                className={`threads-filter-apply-btn ${
                  applyThreadFilterResponse?.isLoading
                    ? 'threads-filter-apply-btn-loading'
                    : ''
                } `}
                onClick={() => {
                  if (!applyThreadFilterResponse?.isLoading) onApplyFilter();
                }}
              >
                <span
                  className="comms-font-size-regular"
                  style={theme.fontConfig.semiBold}
                >
                  {applyThreadFilterResponse?.isLoading
                    ? 'Applying...'
                    : 'Apply Filters'}
                </span>
              </div>
            )} */}
          </div>
          <Divider
            sx={{
              borderColor: '#ddd', // Light gray border for visibility
              marginY: 2, // Adds vertical spacing around the Divider
              width: '100%', // Ensures the Divider spans the full width
              margin: 0,
            }}
          />
          <div className="thread-clear-filter-container">
            <span
              className="thread-clear-filter-container-text"
              style={{ ...theme.fontConfig.semiBold, fontWeight: 500 }}
              onClick={() => {
                onClearFilter();
              }}
            >
              Clear Filter
            </span>
            {tabs?.length !== 0 && !isNull(renderFilters()) && (
              <div
                className={`threads-filter-apply-btn ${
                  applyThreadFilterResponse?.isLoading
                    ? 'threads-filter-apply-btn-loading'
                    : ''
                } `}
                onClick={() => {
                  if (!applyThreadFilterResponse?.isLoading) onApplyFilter();
                }}
              >
                <span
                  className="comms-font-size-regular"
                  style={{ ...theme.fontConfig.semiBold, fontWeight: 500 }}
                >
                  {applyThreadFilterResponse?.isLoading
                    ? 'Applying...'
                    : 'Apply'}
                </span>
              </div>
            )}
          </div>
        </div>
      </Popover>
    </div>
  );
};
