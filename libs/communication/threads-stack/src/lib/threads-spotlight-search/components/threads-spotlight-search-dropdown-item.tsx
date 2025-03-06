import React, { forwardRef, useMemo } from 'react';
import '../threads-spotlight-search-style.scss';
import { Avatar } from '../../avatar/avatar';
import { SearchCustomerItem } from '@zonofi/seller-rtk-store';

interface ThreadsSpotlightSearchDropdownItemProps {
  index: number;
  isFocusedItem: boolean;
  item: SearchCustomerItem;
  handleMouseEnter: (index: number) => void;
  handleMouseHoverBtn: (index: number) => void;
  focusedBtnIndex: number;
  handleCustomerClick: (channelId: string) => void;
  isKeyboardFocus: boolean;
  handleCreateOrderClick: (customerId: string, channelId: string) => void;
  handleSendPaymentRequest: (customerId: string, channelId: string) => void;
  handleSendInvoice: (customerId: string, channelId: string) => void;
}

export const ThreadsSpotlightSearchDropdownItem = forwardRef<
  HTMLDivElement,
  ThreadsSpotlightSearchDropdownItemProps
>(
  (
    {
      index,
      isFocusedItem,
      item,
      handleMouseEnter,
      handleMouseHoverBtn,
      focusedBtnIndex,
      isKeyboardFocus,
      handleCustomerClick,
      handleCreateOrderClick,
      handleSendPaymentRequest,
      handleSendInvoice,
    },
    ref
  ) => {
    const phoneNumber = (phone: string) => {
      if (phone && phone.charAt(0) === '0')
        return '+' + phone.slice(1, phone.length - 1);
    };

    const toCamelCase = (str: string) => {
      return str
        .toLowerCase()
        .split(' ')
        .map((word, index) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    };

    const buttonsData = useMemo(() => {
      return [
        {
          label: 'Create Order',
          onClick: () => {
            handleCreateOrderClick(item.inviteId || '', item.channelId || '');
          },
        },
        {
          label: 'Send Invoice',
          onClick: () => {
            handleSendInvoice(item.inviteId || '', item.channelId || '');
          },
        },
        {
          label: 'Send Payment Request',
          onClick: () => {
            handleSendPaymentRequest(item.inviteId || '', item.channelId || '');
          },
        },
      ];
    }, [
      handleCreateOrderClick,
      handleSendInvoice,
      handleSendPaymentRequest,
      item.channelId,
      item.inviteId,
    ]);
    return (
      <div
        className={`threads-spotlight-search-dropdown-item ${
          isFocusedItem ? 'focused' : ''
        }`}
        onMouseEnter={() => handleMouseEnter(index)}
        ref={ref}
        onClick={() => handleCustomerClick(item?.channelId || '')}
      >
        <div className="threads-spotlight-search-dropdown-item-details">
          <div className="threads-spotlight-search-dropdown-item-with-avatar">
            <Avatar title={item.companyName} />
            <div className="threads-spotlight-search-dropdown-item-details-data">
              <span className="primary-font-semibold comms-font-size-regular">
                {toCamelCase(item.companyName)}
              </span>
              <span
                className="primary-font-regular comms-font-size-small"
                style={{ color: '#8C8C8C' }}
              >
                {phoneNumber(item.phone)}
                {item.firstName && `・${item.firstName} ${item.lastName}`}
                {item.spaceName &&
                  `・
                {item.spaceName}`}
              </span>
            </div>
          </div>

          {isFocusedItem && (
            <div className="threads-spotlight-search-dropdown-item-details-buttons">
              {buttonsData.map(({ label, onClick }, btnIndex) => {
                const index = btnIndex + 1;
                return (
                  <div
                    key={`${index}-${label}`}
                    className={`threads-spotlight-search-dropdown-item-details-btn ${
                      focusedBtnIndex === index ? 'focused' : ''
                    }`}
                  >
                    <button
                      onMouseEnter={() => handleMouseHoverBtn(index)}
                      autoFocus={
                        Boolean(!isNaN(focusedBtnIndex)) &&
                        index === focusedBtnIndex
                      }
                      onClick={onClick}
                    >
                      <span className="primary-font-semibold comms-font-size-regular">
                        {label}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {/* {isFocusedItem && <COMMS_SVGS.Menu />} */}
      </div>
    );
  }
);
