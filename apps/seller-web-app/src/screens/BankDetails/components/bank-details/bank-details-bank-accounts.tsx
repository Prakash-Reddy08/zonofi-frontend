import React from 'react';
import { AllInclusiveTable } from '@zonofi/shared';
import { BankAccountsEmptyState } from '@zonofi/seller-components';

interface BankDetailsBankAccountsProps {
  columns: any;
  data: any;
  editAccount?: () => void;
  removeAccount?: () => void;
}
export const BankDetailsBankAccounts: React.FC<
  BankDetailsBankAccountsProps
> = ({ columns, data, editAccount, removeAccount }) => {
  return (
    <div className="bank-details-screen-tables-bank-accounts">
      <AllInclusiveTable columns={columns} data={data} />
      {data.length === 0 && <BankAccountsEmptyState />}
    </div>
  );
};
