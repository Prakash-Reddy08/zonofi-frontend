import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';

interface BankDetailsUpiIdsProps {
  columns: any;
  data: any;
}

export const BankDetailsUpiIds: React.FC<BankDetailsUpiIdsProps> = ({
  columns,
  data,
}) => {
  return (
    <div className="bank-details-screen-tables-upi-ids">
      <AllInclusiveTable columns={columns} data={data} />
    </div>
  );
};
