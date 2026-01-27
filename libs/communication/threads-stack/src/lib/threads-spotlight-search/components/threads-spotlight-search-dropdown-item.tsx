import React, { forwardRef, useMemo } from 'react';
import '../threads-spotlight-search-style.scss';
import { Avatar } from '../../avatar/avatar';
import { CustomerThreadItem } from '@zonofi/seller-rtk-store';
import { getTagStyle } from './search-channel-tag-manager';
import { SHARED_SVGS } from '@zonofi/shared';

interface ThreadsSpotlightSearchDropdownItemProps {
  index: number;
  isFocusedItem: boolean;
  item: CustomerThreadItem;
  handleMouseEnter: (index: number) => void;
  handleMouseHoverBtn: (index: number) => void;
  focusedBtnIndex: number;
  handleCustomerClick: (channelId: string, isCustomer?: boolean) => void;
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
      return '+' + phone;
    };

    const toCamelCase = (str: string) => {
      return str
        ?.toLowerCase()
        ?.split(' ')
        ?.map((word, index) => word.charAt(0).toUpperCase() + word.slice(1))
        ?.join(' ');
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
    const threadTag = getTagStyle(item.channelSubType);
    return (
      <div
        className={`threads-spotlight-search-dropdown-item ${
          isFocusedItem ? 'focused' : ''
        }`}
        onMouseEnter={() => handleMouseEnter(index)}
        ref={ref}
        onClick={() =>
          handleCustomerClick(
            item?.channelId || '',
            item?.channelType === 'C' || item?.channelSubType === 'CUST'
          )
        }
      >
        <div className="threads-spotlight-search-dropdown-item-details">
          <div className="threads-spotlight-search-dropdown-item-with-avatar">
            <Avatar title={(item?.channelName || item.companyName) ?? ''} />
            <div className="threads-spotlight-search-dropdown-item-details-data">
              <span className="primary-font-semibold comms-font-size-regular threads-spotlight-search-dropdown-item-details-data-container">
                <span>
                  {' '}
                  {toCamelCase(
                    (item?.channelName || item.companyName) as string
                  )}
                </span>
                <span
                  style={{ backgroundColor: threadTag?.bgColor }}
                  className="threads-spotlight-search-dropdown-item-details-data-container-tag"
                >
                  <img src={threadTag.icon} alt="eachImage" />
                  <span className="threads-spotlight-search-dropdown-item-details-data-container-title primary-font-regualr">
                    {threadTag?.label}
                  </span>
                </span>
              </span>
              {item?.channelType === 'C' && (
                <span
                  className="primary-font-regular comms-font-size-small"
                  style={{ color: '#8C8C8C' }}
                >
                  {phoneNumber(item.phone)}
                  {item.name && `・${item.name}`}
                </span>
              )}
            </div>
          </div>

          {/* {isFocusedItem && (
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
          )} */}
        </div>
        {/* {isFocusedItem && <COMMS_SVGS.Menu />} */}
      </div>
    );
  }
);
