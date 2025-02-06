import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';

interface BankDetailsUpiIdsProps {
  columns: any;
}

export const BankDetailsUpiIds: React.FC<BankDetailsUpiIdsProps> = ({
  columns,
}) => {
  return (
    <div className="bank-details-screen-tables-upi-ids">
      <AllInclusiveTable columns={columns} data={[]} />
    </div>
  );
};
