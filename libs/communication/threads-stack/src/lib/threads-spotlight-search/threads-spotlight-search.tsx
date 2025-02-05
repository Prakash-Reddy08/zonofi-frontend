import React, { useEffect, useState, useRef } from 'react';
import './threads-spotlight-search-style.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThreadsSpotlightSearchDropdown } from './components/threads-spotlight-search-dropdown';
import { useThreadsSpotlightSearch } from './hooks/useThreadsSpotlightSearch';

export const ThreadsSpotlightSearch: React.FunctionComponent = () => {
  const {
    isSearchOpen,
    dropdownVisible,
    query,
    openSearch,
    closeSearch,
    handleKeyDown,
    handleInputChange,
    customerThreadsSearchData,
    activeData,
    focusedIndex,
    handleMouseEnter,
    handleMouseLeave,
    setFocusedIndex,
    handleMouseHoverBtn,
    handleItemKeyDown,
    focusedBtnIndex,
    setFocusedBtnIndex,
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
            onKeyDown={handleKeyDown}
          >
            <COMMS_SVGS.Search className="thread-search-icon" />
            <input
              type="text"
              placeholder="Search Customer"
              value={query}
              onChange={handleInputChange}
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
              customerData={customerThreadsSearchData || []}
              activeData={activeData}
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
            />
          )}
        </div>
      )}
    </>
  );
};

export default ThreadsSpotlightSearch;
