import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import React from 'react';
import './bank-details-upi-ids.scss';
import { UpiIdsEmptyState } from '../../upi-ids-empty-state/upi-ids-empty-state';

interface BankDetailsUpiIdsProps {
  columns: any;
  data: any;
  areAccountsBeingFetched: boolean;
}

export const BankDetailsUpiIds: React.FC<BankDetailsUpiIdsProps> = ({
  columns,
  data,
  areAccountsBeingFetched,
}) => {
  return (
    <div className="bank-details-upi-ids">
      <span className="bank-details-upi-ids-heading primary-font-semibold">
        UPI Details
      </span>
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
