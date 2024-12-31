import React, { useCallback, useEffect, useRef, useState } from 'react';
import '../threads-spotlight-search-style.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Avatar } from '../../avatar/avatar';
import { SearchCustomerItem } from '@zonofi/seller-rtk-store';

interface ThreadsSpotlightSearchDropdownItemProps {
  index: number;
  isFocusedItem: boolean;
  item: SearchCustomerItem;
  handleMouseEnter: (index: number) => void;
  handleMouseLeave: () => void;
  handleMouseHoverBtn: (index: number) => void;
  handleItemKeyDown: (event: React.KeyboardEvent) => void;
  focusedBtnIndex: number;
  setFocusedBtnIndex: (value: React.SetStateAction<number>) => void;
}

export const ThreadsSpotlightSearchDropdownItem: React.FC<
  ThreadsSpotlightSearchDropdownItemProps
> = ({
  index,
  isFocusedItem,
  item,
  handleMouseEnter,
  handleMouseLeave,
  handleMouseHoverBtn,
  handleItemKeyDown,
  focusedBtnIndex,
  setFocusedBtnIndex,
}) => {
  useEffect(() => {
    if (!isFocusedItem) setFocusedBtnIndex(0);
  }, [isFocusedItem]);

  return (
    <div
      className={`threads-spotlight-search-dropdown-item ${
        isFocusedItem ? 'focused' : ''
      }`}
      onMouseEnter={() => handleMouseEnter(index)}
      onMouseLeave={handleMouseLeave}
      onKeyDown={handleItemKeyDown}
    >
      <div className="threads-spotlight-search-dropdown-item-details">
        <div className="threads-spotlight-search-dropdown-item-with-avatar">
          <Avatar title={item.companyName} />
          <div className="threads-spotlight-search-dropdown-item-details-data">
            <span className="primary-font-semibold comms-font-size-sub-heading">
              {item.companyName}
            </span>
            <span
              className="primary-font-regular comms-font-size-regular"
              style={{ color: '#8C8C8C' }}
            >
              {item.phone}・{item.firstName} {item.lastName}・{item.spaceName} -{' '}
              {item.distributorCode}
            </span>
          </div>
        </div>

        {isFocusedItem && (
          <div className="threads-spotlight-search-dropdown-item-details-buttons">
            {['Create Order', 'Send Invoice', 'Send Payment Request'].map(
              (label, btnIndex) => (
                <div
                  key={`${btnIndex}-${label}`}
                  className={`threads-spotlight-search-dropdown-item-details-btn ${
                    focusedBtnIndex == btnIndex ? 'focused' : ''
                  }`}
                >
                  <button onMouseEnter={() => handleMouseHoverBtn(btnIndex)}>
                    <span className="primary-font-semibold comms-font-size-regular">
                      {label}
                    </span>
                  </button>
                </div>
              )
            )}
          </div>
        )}
      </div>
      {isFocusedItem && <COMMS_SVGS.Menu />}
    </div>
  );
};
