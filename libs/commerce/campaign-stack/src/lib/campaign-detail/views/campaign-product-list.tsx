import React from 'react';
import { AllInclusiveTable } from '@zonofi/shared';

interface CampaignProductListProps {
  columns: any;
  columnData: any;
}

export const CampaignProductList: React.FC<CampaignProductListProps> = ({
  columnData,
  columns,
}) => {
  return (
    <AllInclusiveTable
      columns={columns}
      data={columnData || []}
      overrideCellWidth={true}
      wrapperClassName={'tour-campaign-product-list'}
    />
  );
};
