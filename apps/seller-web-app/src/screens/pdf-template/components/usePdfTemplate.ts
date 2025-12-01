import React from 'react';

export const usePdfTemplate = () => {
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

  return {
    items,
  };
};
