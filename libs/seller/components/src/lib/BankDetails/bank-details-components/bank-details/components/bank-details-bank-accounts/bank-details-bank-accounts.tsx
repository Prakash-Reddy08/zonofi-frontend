import React from 'react';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { BankAccountsEmptyState } from '@zonofi/seller-components';
import './bank-details-bank-accounts.scss';

interface BankDetailsBankAccountsProps {
  columns: any;
  data: any;
  areAccountsBeingFetched: boolean;
  onOpenDrawer: () => void;
}
export const BankDetailsBankAccounts: React.FC<
  BankDetailsBankAccountsProps
> = ({ columns, data, areAccountsBeingFetched, onOpenDrawer }) => {
  return (
    <div className="bank-details-bank-accounts">
      <span className="bank-details-bank-accounts-heading primary-font-semibold">
        Bank Details
      </span>
      {areAccountsBeingFetched ? (
        <div className="bank-details-bank-accounts-tables">
          <TableSkeleton columnCount={5} />
        </div>
      ) : (
        <div className="bank-details-bank-accounts-tables">
          <AllInclusiveTable
            columns={columns}
            data={data}
            wrapperClassName="fixActionColumn customer-data-table"
          />
          {data.length === 0 && <BankAccountsEmptyState onOpenDrawer={onOpenDrawer} />}
        </div>
      )}
    </div>
  );
};
