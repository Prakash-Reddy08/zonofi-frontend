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
    <div className="price-list-details">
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
        segments={priceListData?.segmentValue?.map((x) => x?.name)}
        cfaNames={priceListData?.cfaData?.map((x) => x?.name ?? '') ?? []}
        customerNames={
          priceListData?.customersData?.map((x) => x?.name ?? '') ?? []
        }
        segments={priceListData?.segmentsData?.map((x) => x?.name)}
        totalCount={priceListData?.totalCount}
      />
    </div>
  );
};

export default PriceListDetails;
