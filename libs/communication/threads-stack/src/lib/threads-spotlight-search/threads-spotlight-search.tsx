import React from 'react';
import './threads-spotlight-search-style.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ThreadsSpotlightSearchDropdown } from './components/threads-spotlight-search-dropdown';
import { useThreadsSpotlightSearch } from './hooks/useThreadsSpotlightSearch';
import { ThreadsSpotlightSearchDropdownHeader } from './components/threads-spotlight-search-dropdown-header';

interface ThreadsSpotlightSearchProps {
  closeSpotlightSearch: () => void;
  isSpotlightSearchOpen: boolean;
  createCustomerDrawerOpen: boolean;
  setCreateCustomerDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ThreadsSpotlightSearch: React.FC<ThreadsSpotlightSearchProps> = ({
  closeSpotlightSearch,
  isSpotlightSearchOpen,
  createCustomerDrawerOpen,
  setCreateCustomerDrawerOpen,
}) => {
  const {
    isKeyboardFocus,
    dropdownVisible,
    setDropdownVisible,
    query,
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
    onAddNewCustomerClick,
    closeCreateCustomerDrawer,
    closeSearch,
    inputRef,
  } = useThreadsSpotlightSearch(
    isSpotlightSearchOpen,
    closeSpotlightSearch,
    createCustomerDrawerOpen,
    setCreateCustomerDrawerOpen
  );

  return (
    <div
      className="threads-spotlight-search-display"
      onClick={() => closeSearch()}
      style={
        isSpotlightSearchOpen
          ? {
              display: 'flex',
            }
          : {
              display: 'none',
            }
      }
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`threads-spotlight-search-bar ${
          dropdownVisible ? 'dropdown-visible' : ''
        }`}
      >
        <COMMS_SVGS.Search className="thread-search-icon" />
        <input
          ref={inputRef}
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
          style={{
            fontSize: '20px',
          }}
          autoFocus
          className="primary-font-semibold"
        />
        <div className="threads-spotlight-search-keyboard-shortcut">
          <span className="comms-font-size-small secondary-font-regular">
            <strong>Esc</strong> to Close
          </span>
        </div>
      </div>
      {dropdownVisible && (
        <div>
          <ThreadsSpotlightSearchDropdownHeader
            noOfThreads={
              searchThreadsAPIResponse?.data?.customerThreads?.length ?? 0
            }
            query={query}
          />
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
            createCustomerDrawerOpen={createCustomerDrawerOpen}
            onAddNewCustomerClick={onAddNewCustomerClick}
            closeCreateCustomerDrawer={closeCreateCustomerDrawer}
            query={query}
          />
        </div>
      )}
    </div>
  );
};

export default ThreadsSpotlightSearch;
