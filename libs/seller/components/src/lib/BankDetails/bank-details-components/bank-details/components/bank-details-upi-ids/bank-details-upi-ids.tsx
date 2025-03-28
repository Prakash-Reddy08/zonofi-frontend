import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import React from 'react';
import './bank-details-upi-ids.scss';
import { UpiIdsEmptyState } from '../../upi-ids-empty-state/upi-ids-empty-state';
import { PaymentNotificationtype } from '@zonofi/seller-rtk-store';

interface BankDetailsUpiIdsProps {
  columns: any;
  data: any;
  areAccountsBeingFetched: boolean;
  upiHealthMsg: {
    health: any;
    msg: any;
  };
  upiSettings: PaymentNotificationtype;
}

export const BankDetailsUpiIds: React.FC<BankDetailsUpiIdsProps> = ({
  columns,
  data,
  areAccountsBeingFetched,
  upiHealthMsg,
  upiSettings,
}) => {
  return (
    <div className="bank-details-upi-ids">
      <span className="bank-details-upi-ids-heading primary-font-semibold">
        UPI Details
      </span>
      {upiSettings !== PaymentNotificationtype.All && (
        <div className="bank-details-screen-tables-health">
          <img src={SHARED_SVGS.Warning} alt="" />
          <span className="primary-font-regular">{upiHealthMsg?.msg}</span>
        </div>
      )}
      {areAccountsBeingFetched ? (
        <div className="bank-details-upi-ids-tables">
          <TableSkeleton columnCount={5} />
        </div>
      ) : (
        <div className="bank-details-upi-ids-tables">
          <AllInclusiveTable
            columns={columns}
            data={data}
            wrapperClassName="fixActionColumn customer-data-table"
          />
          {data.length === 0 && <UpiIdsEmptyState />}
        </div>
      )}
    </div>
  );
};
