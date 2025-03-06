import React, { useRef, useEffect } from 'react';
import '../threads-spotlight-search-style.scss';
import { ThreadsSpotlightSearchDropdownItem } from './threads-spotlight-search-dropdown-item';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { SearchThreadsResponse } from '@zonofi/seller-rtk-store';
import { NoProductsFound } from './no-products-found';
import { Spinner } from '@zonofi/commerce-common';
import { SHARED_SVGS } from '@zonofi/shared';

interface SpotlightSearchDropdownProps {
  customerData: SearchThreadsResponse['customerThreads'];
  activeData: {
    organization: string;
    mobile: string;
    customer: string;
    state: string;
    pincode: string;
  }[];
  focusedIndex: number;
  handleMouseEnter: (index: number) => void;
  handleMouseHoverBtn: (index: number) => void;
  focusedBtnIndex: number;
  searchText: string;
  isSearching: boolean;
  isKeyboardFocus: boolean;
  handleCustomerClick: (channelId: string) => void;
  handleCreateOrderClick: (customerId: string, channelId: string) => void;
  handleSendPaymentRequest: (customerId: string, channelId: string) => void;
  handleSendInvoice: (customerId: string, channelId: string) => void;
  createCustomerDrawerOpen: boolean;
  onAddNewCustomerClick: () => void;
  closeCreateCustomerDrawer: () => void;
}

export const ThreadsSpotlightSearchDropdown: React.FC<
  SpotlightSearchDropdownProps
> = ({
  customerData = [],
  activeData,
  focusedIndex,
  handleMouseEnter,
  handleMouseHoverBtn,
  focusedBtnIndex,
  searchText,
  isSearching,
  isKeyboardFocus,
  handleCustomerClick,
  handleCreateOrderClick,
  handleSendInvoice,
  handleSendPaymentRequest,
  onAddNewCustomerClick,
}) => {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (focusedIndex >= 0 && itemRefs.current[focusedIndex]) {
      itemRefs.current[focusedIndex]?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest', // Align the focused item in the center of the dropdown
      });
    }
  }, [focusedIndex]);

  return (
    <div
      className="threads-spotlight-search-dropdown"
      onKeyDown={(e) => {
        e.preventDefault();
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="threads-spotlight-search-dropdown-container">
        <div className="threads-spotlight-search-dropdown-header">
          <span className="comms-font-size-regular primary-font-semibold">
            Threads
          </span>
          <div className="threads-spotlight-search-dropdown-header-keyboard">
            <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
              <COMMS_SVGS.EnterKey />
              <span className="comms-font-size-regular primary-font-regular">
                Enter to select
              </span>
            </div>
            <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
              <COMMS_SVGS.DownKey />
              <COMMS_SVGS.UpKey />
              <span className="comms-font-size-regular primary-font-regular">
                Arrows to move
              </span>
            </div>
            <div className="threads-spotlight-search-dropdown-header-keyboard-shortcut">
              <COMMS_SVGS.TabKey />
              <span className="comms-font-size-regular primary-font-regular">
                Tab to choose
              </span>
            </div>
          </div>
        </div>
        <div className="threads-spotlight-search-dropdown-item-container">
          {isSearching ? (
            <div className="spotlight-search-dropdown-loading">
              <Spinner color="#454545" size={'small'} />
            </div>
          ) : customerData.length > 0 ? (
            customerData.map((item, index) => (
              <ThreadsSpotlightSearchDropdownItem
                key={index}
                index={index}
                ref={(el) => (itemRefs.current[index] = el)}
                isFocusedItem={focusedIndex === index}
                item={item}
                handleMouseEnter={() => handleMouseEnter(index)}
                handleMouseHoverBtn={handleMouseHoverBtn}
                focusedBtnIndex={focusedBtnIndex}
                isKeyboardFocus={isKeyboardFocus}
                handleCustomerClick={handleCustomerClick}
                handleCreateOrderClick={handleCreateOrderClick}
                handleSendPaymentRequest={handleSendPaymentRequest}
                handleSendInvoice={handleSendInvoice}
              />
            ))
          ) : (
            <NoProductsFound searchText={searchText} />
          )}
        </div>
      </div>
      {/* <div className="threads-spotlight-search-dropdown-header">
        <span className="comms-font-size-regular primary-font-semibold">
          Active Orders
        </span>
      </div>
      <div className="threads-spotlight-search-dropdown-item-container">
        {activeData.map((item, index) => (
          <ThreadsSpotlightSearchDropdownItem
            key={dataLen + index}
            index={dataLen + index}
            isFocusedItem={focusedIndex === dataLen + index}
            item={item}
            handleMouseEnter={() => handleMouseEnter(dataLen + index)}
            handleMouseLeave={handleMouseLeave}
            handleMouseHoverBtn={handleMouseHoverBtn}
            handleItemKeyDown={handleItemKeyDown}
            focusedBtnIndex={focusedBtnIndex}
            setFocusedBtnIndex={setFocusedBtnIndex}
          />
        ))}
      </div> */}
      <div className="threads-spotlight-search-dropdown-container">
        <div className="threads-spotlight-search-dropdown-header">
          <span className="comms-font-size-regular primary-font-semibold">
            Add a New Customer
          </span>
        </div>
        <div
          className="threads-spotlight-search-dropdown-container-button"
          onClick={onAddNewCustomerClick}
        >
          <img src={SHARED_SVGS.AddCircleBlueIcon} alt="Add" />
          <span className="primary-font-regular">Add Customer</span>
        </div>
      </div>
    </div>
  );
};
