import React from 'react';
import './list.scss';
import Criteria from './criteria';
import Details from './details';
import {
  getCfaCustomerIds,
  getPriceListFormData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface PriceListDetailsProps {
  page?: number;
}

export const PriceListDetails = (props: PriceListDetailsProps) => {
  const formDetail = useAppSelector(getPriceListFormData);
  const cfaAndCustomerNames = useAppSelector(getCfaCustomerIds);
  return (
    <div className="from-header" style={{ height: 'unset', overflow: 'unset' }}>
      <Details
        name={formDetail.name}
        code={formDetail.code}
        startDate={formDetail.startDate}
        endDate={formDetail.endDate}
      />
      <div className="divider" />
      <Criteria
        cfaNames={cfaAndCustomerNames.cfaName}
        customerNames={cfaAndCustomerNames.customerName}
        pincodes={cfaAndCustomerNames.pincode}
      />
    </div>
  );
};

export default PriceListDetails;
