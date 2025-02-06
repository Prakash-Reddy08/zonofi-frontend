import React, { forwardRef, useEffect, useState } from 'react';
import '../threads-spotlight-search-style.scss';
import { ThreadsSpotlightSearchDropdownItem } from './threads-spotlight-search-dropdown-item';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { SearchThreadsResponse } from '@zonofi/seller-rtk-store';
import { NoProductsFound } from './no-products-found';
import { Spinner } from '@zonofi/commerce-common';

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
  handleKeyDown: (event: React.KeyboardEvent) => void;
  setFocusedIndex: (value: React.SetStateAction<number>) => void;
  handleMouseEnter: (index: number) => void;
  handleMouseLeave: () => void;
  handleMouseHoverBtn: (index: number) => void;
  handleItemKeyDown: (event: React.KeyboardEvent) => void;
  focusedBtnIndex: number;
  setFocusedBtnIndex: (value: React.SetStateAction<number>) => void;
  searchText: string;
  isSearching: boolean;
  handleCreateOrderClick: (customerId: string, channelId: string) => void;
  handleSendPaymentRequest: (customerId: string, channelId: string) => void;
  handleSendInvoice: (customerId: string, channelId: string) => void;
}

export const ThreadsSpotlightSearchDropdown: React.FC<
  SpotlightSearchDropdownProps
> = ({
  customerData = [],
  activeData,
  handleKeyDown,
  focusedIndex,
  handleMouseEnter,
  handleMouseLeave,
  handleMouseHoverBtn,
  handleItemKeyDown,
  focusedBtnIndex,
  setFocusedBtnIndex,
  searchText,
  isSearching,
  handleCreateOrderClick,
  handleSendInvoice,
  handleSendPaymentRequest,
}) => {
  return (
    <div
      className="threads-spotlight-search-dropdown"
      onKeyDown={(e) => {
        e.preventDefault();
      }}
      onClick={(e) => e.stopPropagation()}
    >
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
              isFocusedItem={focusedIndex === index}
              item={item}
              handleMouseEnter={() => handleMouseEnter(index)}
              handleMouseLeave={handleMouseLeave}
              handleMouseHoverBtn={handleMouseHoverBtn}
              handleItemKeyDown={handleItemKeyDown}
              focusedBtnIndex={focusedBtnIndex}
              setFocusedBtnIndex={setFocusedBtnIndex}
              handleCreateOrderClick={handleCreateOrderClick}
              handleSendPaymentRequest={handleSendPaymentRequest}
              handleSendInvoice={handleSendInvoice}
              handleKeyDown={handleKeyDown}
            />
          ))
        ) : (
          <NoProductsFound searchText={searchText} />
        )}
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
    </div>
  );
};
