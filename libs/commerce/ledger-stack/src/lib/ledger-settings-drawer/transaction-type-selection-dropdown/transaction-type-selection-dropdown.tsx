import React, { useState } from 'react';
import { TransactionType, TxnRow } from '../interface';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { SHARED_SVGS } from '@zonofi/shared';
import './transaction-type-selection-dropdown.scss';
import { TransactionTypeEnum } from '@zonofi/seller-rtk-store';

interface TransactionTypeSelectionDropdownProps {
  transactionTypes: TransactionType[];
  txnRow: TxnRow;
  updateType: (rowId: string, type: TransactionTypeEnum | null) => void;
}

export const TransactionTypeSelectionDropdown: React.FC<
  TransactionTypeSelectionDropdownProps
> = ({ transactionTypes, txnRow, updateType }) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isDropdownOpen = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="transaction-type-selection-dropdown">
      <div
        className={`transaction-type-selection-dropdown-trigger ${!txnRow?.canBeEdited ? 'disabled' : ''}`}
        onClick={(e) => {
          if (txnRow?.canBeEdited) handleClick(e);
        }}
      >
        <div className="dropdown-trigger-left">
          {txnRow?.txnType && (
            <div
              className={`${txnRow?.txnType === 'both' ? 'both-txn-indicator' : txnRow?.txnType === 'CN' ? 'credit-txn-indicator' : 'debit-txn-indicator'} `}
            />
          )}
          {txnRow?.type ? (
            <span
              className={`dropdown-trigger-text primary-font-regular ${!txnRow?.canBeEdited ? 'disabled' : ''}`}
            >
              {txnRow?.type}
            </span>
          ) : (
            <span
              className={`dropdown-trigger-text nocode primary-font-regular ${!txnRow?.canBeEdited ? 'disabled' : ''}`}
            >
              Select Code
            </span>
          )}
        </div>
        <img src={SHARED_SVGS.ArrowDownDark} alt="" />
      </div>
      <Menu
        anchorEl={anchorEl}
        open={isDropdownOpen}
        onClose={handleClose}
        PaperProps={{
          sx: {
            width: '320px',
            height: '360px',
            overflow: 'auto',
          },
        }}
      >
        {transactionTypes?.map((transactionType) => (
          <MenuItem
            onClick={() => {
              updateType(txnRow?.rowId, transactionType?.type);
              handleClose();
            }}
          >
            <div className={'transaction-type-menu-item'}>
              <div
                className={`${transactionType?.txnType === 'both' ? 'both-txn-indicator' : transactionType?.txnType === 'CN' ? 'credit-txn-indicator' : 'debit-txn-indicator'}`}
                style={{
                  marginTop: '8px',
                }}
              />
              <div className="transaction-type-menu-item-content">
                <span className="transaction-type-menu-item-content-heading primary-font-regular">
                  {transactionType?.type}
                  {' — '}
                  {transactionType?.name}
                </span>
                <span className="transaction-type-menu-item-content-description primary-font-regular">
                  {transactionType?.description}
                </span>
              </div>
            </div>
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};
