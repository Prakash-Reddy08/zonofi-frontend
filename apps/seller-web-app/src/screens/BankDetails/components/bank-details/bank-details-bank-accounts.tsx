import React from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable } from '@zonofi/shared';
import { BankAccount } from '@zonofi/seller-rtk-store';

interface BankDetailsBankAccountsProps {
  columns: any;
  data: BankAccount[];
  editAccount?: () => void;
  removeAccount?: () => void;
}
export const BankDetailsBankAccounts: React.FC<
  BankDetailsBankAccountsProps
> = ({ columns, data, editAccount, removeAccount }) => {
  return (
    <div className="bank-details-screen-tables-bank-accounts">
      <AllInclusiveTable columns={columns} data={data} />
    </div>
  );
};
