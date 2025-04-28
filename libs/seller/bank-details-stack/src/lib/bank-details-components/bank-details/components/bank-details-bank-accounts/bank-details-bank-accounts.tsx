import React from 'react';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { BankAccountsEmptyState } from '@zonofi/bank-details-stack';
import './bank-details-bank-accounts.scss';
import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';
import { BankAccountsEmptyState } from '../../bank-accounts-empty-state/bank-accounts-empty-state';

interface BankDetailsBankAccountsProps {
  columns: any;
  data: any;
  areAccountsBeingFetched: boolean;
  bankHealthMsg: {
    health: any;
    msg: any;
  };
  onOpenDrawer: () => void;
  bankSettings: PaymentNotificationtype;
}
export const BankDetailsBankAccounts: React.FC<
  BankDetailsBankAccountsProps
> = ({
  columns,
  data,
  areAccountsBeingFetched,
  bankHealthMsg,
  bankSettings,
  onOpenDrawer,
}) => {
  return (
    <div className="bank-details-bank-accounts">
      <span className="bank-details-bank-accounts-heading primary-font-semibold">
        Bank Details
      </span>
      {bankSettings !== PaymentNotificationtype.All && (
        <div className="bank-details-screen-tables-health">
          <img src={SHARED_SVGS.Warning} alt="" />
          <span className="primary-font-regular">{bankHealthMsg?.msg}</span>
        </div>
      )}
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
          {data.length === 0 && (
            <BankAccountsEmptyState onOpenDrawer={onOpenDrawer} />
          )}
        </div>
      )}
    </div>
  );
};
