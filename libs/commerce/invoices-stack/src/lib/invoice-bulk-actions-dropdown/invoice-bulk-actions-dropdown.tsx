import React, { useState } from 'react';
import './invoice-bulk-actions-dropdown.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { Menu, MenuItem, IconButton } from '@mui/material';

interface InvoiceBulkActionsDropdownProps {
  setBulkInvoiceDownload: React.Dispatch<React.SetStateAction<boolean>>;
  setBulkPaymentRequest: React.Dispatch<React.SetStateAction<boolean>>;
}

export const InvoiceBulkActionsDropdown: React.FC<
  InvoiceBulkActionsDropdownProps
> = ({ setBulkInvoiceDownload, setBulkPaymentRequest }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isDropdownOpen = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handlePaymentRequest = () => {
    setBulkPaymentRequest(true);
    setBulkInvoiceDownload(false);
    handleClose();
  };

  const handleInvoiceDownload = () => {
    setBulkInvoiceDownload(true);
    setBulkPaymentRequest(false);
    handleClose();
  };

  return (
    <div className="invoice-bulk-actions-dropdown">
      <div
        className={`invoice-bulk-actions-dropdown-trigger ${isDropdownOpen && 'dropdown-open'}`}
        onClick={handleClick}
      >
        <span className="invoice-bulk-actions-dropdown-trigger-text primary-font-semibold">
          Bulk Actions
        </span>
        <img
          className="arrowIcon"
          src={SHARED_SVGS.BlueArrowDown}
          alt="Dropdown"
        />
      </div>

      <Menu
        anchorEl={anchorEl}
        open={isDropdownOpen}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        slotProps={{
          paper: {
            sx: {
              boxShadow: '0px 0px 12px 0px #00000040',
              borderRadius: '8px',
              overflow: 'hidden',
              mt: '4px',
            },
          },
        }}
      >
        <div
          className="invoice-bulk-actions-dropdown-container-item"
          onClick={handleInvoiceDownload}
        >
          <img src={SHARED_SVGS.Download} alt="" width={20} />
          <span className="invoice-bulk-actions-dropdown-container-item-text primary-font-regular">
            Download Invoices
          </span>
        </div>
        <div
          className="invoice-bulk-actions-dropdown-container-item"
          onClick={handlePaymentRequest}
        >
          <img src={SHARED_SVGS.SendArrowBlack} alt="" width={20} />
          <span className="invoice-bulk-actions-dropdown-container-item-text primary-font-regular">
            Send Payment Request
          </span>
        </div>
      </Menu>
    </div>
  );
};
