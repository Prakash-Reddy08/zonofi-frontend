import React from 'react';
import './sync-history.scss';
import { ZO_SVGS } from '../../assets/svg';
import { ZO_SYNC_PNGS } from '../../assets/png';
import { useSyncHistory } from './hooks/useSyncHistory';
import { AllInclusiveTable } from '@zonofi/sync-components';
import { useSyncNowCustom } from './sync-data-custom';
import { DateRange } from 'react-date-range';
import { ToolTip } from '../helper/toolTip';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

export const Synchistory: React.FC = () => {
  const {
    isPageLoading,
    columns,
    tableData,
    fetchData,
    refreshing,
    isCalendarOpen,
    handleClear,
    appliedFilter,
    handleIconClick,
    appliedFilters,
    state,
    isOnline,
    selectedErpType,
    calendarRef,
    handleSelect,
    config,
  } = useSyncHistory();

  const { syncNow, SyncOrderCustom, isSyncing, isOrder } = useSyncNowCustom();

  return (
    <div className="masters">
      {selectedErpType === 'TALLY' ? (
        <div className="masters_top_sec">
          <div className="tally_logo">
            <img src={ZO_SVGS.TallyLogo} alt="Tally Logo" />
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a>
                  <span
                    className={
                      config?.isTallyConnected ? 'connecticon' : 'offconnection'
                    }
                  ></span>
                  <span>
                    {config?.isTallyConnected
                      ? 'Tally Connected'
                      : 'Tally Disconnected'}
                  </span>
                </a>
                <span className="pipeline">|</span>
              </li>
              <li>
                <a>
                  <span className={isOnline ? 'onlineicon' : 'offlineicon'}>
                    <img
                      src={isOnline ? ZO_SVGS.Vector : ZO_SVGS.Disconnected}
                      alt={isOnline ? 'Online Icon' : 'Offline Icon'}
                    />
                  </span>
                  {isOnline ? 'Online' : 'Offline'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="masters_top_sec">
          <div className="custom_logo">
            <img src={ZO_SYNC_PNGS.FolderLogo} alt="Custom Logo" />
            <span>Custom Setup</span>
          </div>
          <div className="tallyconnect_online">
            <ul>
              <li>
                <a>
                  <span className={isOnline ? 'onlineicon' : 'offlineicon'}>
                    <img
                      src={isOnline ? ZO_SVGS.Vector : ZO_SVGS.Disconnected}
                      alt={isOnline ? 'Online Icon' : 'Offline Icon'}
                    />
                  </span>
                  {isOnline ? 'Online' : 'Offline'}
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}

      <div className="history_list_sec">
        <div className="heading">
          <div className="sync-history-container">
            <div className="left">
              <p>Sync History</p>
            </div>
            {appliedFilters && (
              <div className="applied-filters-container">
                <span className="applied-filters-text">
                  Applied date range:
                  <span className="filters-spacing"></span>
                  {appliedFilters.startDate} - {appliedFilters.endDate}
                </span>
                <span onClick={handleClear} className="clear-filters-text">
                  Clear Filters
                </span>
              </div>
            )}
          </div>
          <div className="right">
            <div className="calender-container">
              <div className="calendar-icon-container">
                <ToolTip title="Select the date for sync history details">
                  <img
                    src={ZO_SVGS.Calendar}
                    width="25px"
                    alt="Calendar Icon"
                    onClick={handleIconClick}
                    style={{ cursor: 'pointer', marginTop: '5px' }}
                  />
                </ToolTip>
              </div>
              {isCalendarOpen && (
                <div ref={calendarRef} className="calendar-container">
                  <DateRange
                    editableDateInputs={true}
                    onChange={handleSelect}
                    moveRangeOnFirstSelection={false}
                    ranges={state}
                  />
                  <div className="calendar-buttons">
                    <button onClick={handleClear} className="clear-button">
                      Clear
                    </button>

                    <button onClick={appliedFilter} className="done-button">
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
            {selectedErpType === 'CUSTOM' && (
              <ToolTip
                title={
                  isSyncing
                    ? 'Syncing in progress, please wait...'
                    : 'Click to import Ledgers, StockItems, PriceLists, Vouchers'
                }
              >
                <button
                  className={`sync-now-btn ${
                    isSyncing && 'sync-now-btn-disabled'
                  }`}
                  onClick={syncNow}
                  type="button"
                  disabled={isSyncing}
                >
                  {isSyncing ? 'Syncing...' : 'Import Data'}
                </button>
              </ToolTip>
            )}

            {selectedErpType === 'CUSTOM' && (
              <ToolTip
                title={
                  isSyncing
                    ? 'Exporting in progress, please wait...'
                    : 'Click to Export Sales Orders'
                }
              >
                <button
                  className={`sync-now-btn ${
                    isOrder && 'sync-now-btn-disabled'
                  }`}
                  onClick={() => SyncOrderCustom(true)}
                  type="button"
                  disabled={isOrder}
                >
                  {isSyncing ? 'Exporting Order...' : 'Export Order'}
                </button>
              </ToolTip>
            )}

            <div className="refresh">
              <ToolTip title="Click to get latest status of sync history">
                <button onClick={fetchData}>
                  {refreshing ? 'Refreshing...' : 'Refresh'}
                </button>
              </ToolTip>
            </div>
          </div>
        </div>
        {isPageLoading ? (
          <div className="page-loading-container">
            <div className="loading-spinner" />
          </div>
        ) : (
          <div className="history_list">
            <AllInclusiveTable data={tableData} columns={columns} />
          </div>
        )}
      </div>
    </div>
  );
};
