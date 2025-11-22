import { TEmplateFildUpload } from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';

export const usePdfTemplate = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const items = [
    {
      id: 'dispach_note',
      name: 'Dispatch note',
    },
    {
      id: 'Ledger',
      name: 'Ledger',
    },
    {
      id: 'credit_note',
      name: 'Credit note',
    },
    {
      id: 'debit_note',
      name: 'Debit note',
    },
    {
      id: 'invoice',
      name: 'Invoice',
    },
  ];
  const dropdownOptions = [
    {
      value: TEmplateFildUpload.INVOICE,
      label: 'Invoice',
    },
    {
      value: TEmplateFildUpload.DISPACH_NOTE,
      label: 'Disptch Note',
    },
    {
      value: TEmplateFildUpload.PAYMENT_RECEIPT,
      label: 'Payment Recceipt',
    },
    {
      value: TEmplateFildUpload.CREDIT_NOTE,
      label: 'Credit Note',
    },
    {
      value: TEmplateFildUpload.DEBIT_NOTE,
      label: 'Debit Note',
    },
    {
      value: TEmplateFildUpload.LEDGER,
      label: 'Ledger',
    },
  ];

  return {
    items,
    isDropdownOpen,
    setIsDropdownOpen,
    dropdownOptions,
  };
};
