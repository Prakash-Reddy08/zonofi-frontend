import React from 'react';
import './list.scss';
import Criteria from './criteria';
import Details from './details';
import { PriceListState } from '@zonofi/seller-rtk-store';

interface PriceListDetailsProps {
  priceListData: PriceListState;
  page?: number;
}

export const PriceListDetails: React.FC<PriceListDetailsProps> = ({
  priceListData,
  page,
}) => {
  return (
    <div className="from-header" style={{ height: 'unset', overflow: 'unset' }}>
      <Details
        name={priceListData?.name}
        code={priceListData?.code}
        startDate={priceListData?.startDate}
        endDate={priceListData?.endDate}
      />
      <div className="divider" />
      <Criteria
        cfaNames={priceListData?.cfaName}
        customerNames={priceListData?.customerName}
        pincodes={priceListData?.pincode}
      />
    </div>
  );
};

export default PriceListDetails;
