import React, { useState } from 'react';
import './invoice-bulk-actions-dropdown.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { useOuterClick } from '@zonofi/chats-web';

interface InvoiceBulkActionsDropdownProps {
  setBulkInvoiceDownload: React.Dispatch<React.SetStateAction<boolean>>;
  setBulkPaymentRequest: React.Dispatch<React.SetStateAction<boolean>>;
}

export const InvoiceBulkActionsDropdown: React.FC<
  InvoiceBulkActionsDropdownProps
> = ({ setBulkInvoiceDownload, setBulkPaymentRequest }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const dropdownItems: { text: string; icon?: string; onClick: () => void }[] =
    [
      {
        text: 'Send Payment Request',
        icon: SHARED_SVGS.SendArrowBlack,
        onClick: () => {
          setBulkPaymentRequest(true);
          setBulkInvoiceDownload(false);
          setIsDropdownOpen(false);
        },
      },
      {
        text: 'Download Invoices',
        icon: SHARED_SVGS.DownloadBlue,
        onClick: () => {
          setBulkInvoiceDownload(true);
          setBulkPaymentRequest(false);
          setIsDropdownOpen(false);
        },
      },
    ];

  const onDropdownClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };
  return (
    <div className="invoice-bulk-actions-dropdown" ref={dropdownRef}>
      <div
        className={`invoice-bulk-actions-dropdown-trigger ${
          isDropdownOpen && 'dropdown-open'
        }`}
        onClick={onDropdownClick}
      >
        <span className="invoice-bulk-actions-dropdown-trigger-text primary-font-regular">
          Bulk Actions
        </span>
        <img src={SHARED_SVGS.BlueArrowDown} alt="" />
      </div>
      {isDropdownOpen && (
        <div className="invoice-bulk-actions-dropdown-container">
          {dropdownItems.map((item) => {
            return (
              <div
                className="invoice-bulk-actions-dropdown-container-item"
                onClick={item?.onClick}
              >
                <img src={item?.icon} alt="" width={20} />
                <span className="invoice-bulk-actions-dropdown-container-item-text primary-font-regular">
                  {item?.text}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
