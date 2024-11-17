import React from 'react';
import { AllInclusiveTable } from '@zonofi/shared';

interface CampaignCustomerListProps {
  columns: any;
  columnData: any;
}

export const CampaignCustomerList: React.FC<CampaignCustomerListProps> = ({
  columnData,
  columns,
}) => {
  return (
    <div style={{ height: '75vh' }}>
      <AllInclusiveTable
        columns={columns}
        data={columnData || []}
        overrideCellWidth={true}
      />
    </div>
  );
};
