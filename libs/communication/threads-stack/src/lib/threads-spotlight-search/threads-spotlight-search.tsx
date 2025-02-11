import React from 'react';
import './threads-spotlight-search-style.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThreadsSpotlightSearchDropdown } from './components/threads-spotlight-search-dropdown';
import { useThreadsSpotlightSearch } from './hooks/useThreadsSpotlightSearch';

export const ThreadsSpotlightSearch: React.FunctionComponent = () => {
  const {
    isSearchOpen,
    dropdownVisible,
    setDropdownVisible,
    query,
    openSearch,
    closeSearch,
    handleKeyDown,
    handleInputChange,
    searchThreadsAPIResponse,
    focusedIndex,
    handleMouseEnter,
    handleMouseLeave,
    setFocusedIndex,
    handleMouseHoverBtn,
    handleItemKeyDown,
    focusedBtnIndex,
    setFocusedBtnIndex,
    isSearching,
    handleCreateOrderClick,
    handleSendPaymentRequest,
    handleSendInvoice,
  } = useThreadsSpotlightSearch();

  return (
    <>
      <div className="tooltip-container">
        <button
          onClick={openSearch}
          className="threads-spotlight-search-icon-btn"
        >
          <COMMS_SVGS.Search className="threads-spotlight-search-icon-btn-svg" />
        </button>
        <span className="tooltip-text comms-font-size-medium primary-font-regular">
          Spotlight search
        </span>
      </div>

      {isSearchOpen && (
        <div className="threads-spotlight-search-display" onClick={closeSearch}>
          <div
            onClick={(e) => e.stopPropagation()}
            className={`threads-spotlight-search-bar ${
              dropdownVisible ? 'dropdown-visible' : ''
            }`}
          >
            <COMMS_SVGS.Search className="thread-search-icon" />
            <input
              type="text"
              placeholder="Search Customer"
              value={query}
              onChange={handleInputChange}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Escape') {
                  dropdownVisible ? setDropdownVisible(false) : closeSearch();
                }
                if (e.key === 'ArrowDown') {
                  e.currentTarget.blur();
                }
                handleKeyDown(e);
              }}
              autoFocus
              className="primary-font-semibold comms-font-size-sub-heading"
            />
            <div className="threads-spotlight-search-keyboard-shortcut">
              <span className="comms-font-size-small primary-font-regular">
                <strong>Esc</strong> to Close
              </span>
            </div>
          </div>
          {dropdownVisible && (
            <ThreadsSpotlightSearchDropdown
              customerData={
                searchThreadsAPIResponse?.data?.customerThreads || []
              }
              activeData={[]}
              focusedIndex={focusedIndex}
              handleKeyDown={handleKeyDown}
              setFocusedIndex={setFocusedIndex}
              handleMouseEnter={handleMouseEnter}
              handleMouseLeave={handleMouseLeave}
              handleMouseHoverBtn={handleMouseHoverBtn}
              handleItemKeyDown={handleItemKeyDown}
              focusedBtnIndex={focusedBtnIndex}
              setFocusedBtnIndex={setFocusedBtnIndex}
              searchText={query}
              isSearching={isSearching}
              handleCreateOrderClick={handleCreateOrderClick}
              handleSendPaymentRequest={handleSendPaymentRequest}
              handleSendInvoice={handleSendInvoice}
            />
          )}
        </div>
      )}
    </>
  );
};

export default ThreadsSpotlightSearch;
