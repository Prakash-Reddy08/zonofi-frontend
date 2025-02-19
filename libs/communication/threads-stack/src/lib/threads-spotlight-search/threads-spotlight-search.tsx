import React from 'react';
import './threads-spotlight-search-style.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThreadsSpotlightSearchDropdown } from './components/threads-spotlight-search-dropdown';
import { useThreadsSpotlightSearch } from './hooks/useThreadsSpotlightSearch';

interface ThreadsSpotlightSearchProps {
  isSpotlightSearchOpen: boolean;
  openSpotlightSearch: () => void;
  closeSpotlightSearch: () => void;
}

export const ThreadsSpotlightSearch: React.FC<ThreadsSpotlightSearchProps> = ({
  isSpotlightSearchOpen,
  openSpotlightSearch,
  closeSpotlightSearch,
}) => {
  const {
    isKeyboardFocus,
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
    handleMouseHoverBtn,
    focusedBtnIndex,
    isSearching,
    handleCustomerClick,
    handleCreateOrderClick,
    handleSendPaymentRequest,
    handleSendInvoice,
  } = useThreadsSpotlightSearch();

  return (
    isSpotlightSearchOpen && (
      <div
        className="threads-spotlight-search-display"
        onClick={() => closeSpotlightSearch()}
      >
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
                dropdownVisible
                  ? setDropdownVisible(false)
                  : closeSpotlightSearch();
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
            customerData={searchThreadsAPIResponse?.data?.customerThreads || []}
            activeData={[]}
            focusedIndex={focusedIndex}
            isKeyboardFocus={isKeyboardFocus}
            handleMouseEnter={handleMouseEnter}
            handleMouseHoverBtn={handleMouseHoverBtn}
            focusedBtnIndex={focusedBtnIndex}
            searchText={query}
            isSearching={isSearching}
            handleCustomerClick={handleCustomerClick}
            handleCreateOrderClick={handleCreateOrderClick}
            handleSendPaymentRequest={handleSendPaymentRequest}
            handleSendInvoice={handleSendInvoice}
          />
        )}
      </div>
    )
  );
};

export default ThreadsSpotlightSearch;
