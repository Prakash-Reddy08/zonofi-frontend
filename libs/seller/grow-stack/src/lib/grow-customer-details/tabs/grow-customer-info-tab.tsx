import {
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerInfoTab: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');
  const workspaceId = useAppSelector(getWorkspaceId);

  const [getCustomerDetailsAPI, getCustomerDetailsAPIResponse] =
    useLazySearchCustomerQuery();

  const otherDetails = [
    {
      label: 'Phone No. 2',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'Cust. Code',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'Language',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'Source',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'GST Number',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'CST Number',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'Credit Limit',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'Credit Days',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
    {
      label: 'Price List',
      value: getCustomerDetailsAPIResponse?.data?.distributorCode || '',
    },
  ];

  useEffect(() => {
    if (customerId) {
      getCustomerDetailsAPI({
        workspaceId: workspaceId,
        inviteId: customerId,
        includeInactive: true,
        includeCFA: false,
        includeTeamMembers: true,
      });
    }
  }, [customerId]);

  return (
    <div className="grow-customer-details-info-tab">
      <span className="primary-font-semibold seller-font-size-regular">
        Other Details
      </span>
      <div className="grow-customer-details-divider" />
      <div className="grow-customer-details-info-tab-container">
        <div className="grow-customer-details-info-column">
          {otherDetails?.map((i) => {
            return (
              <div>
                <span className="primary-font-semibold seller-font-size-regular">
                  {i?.label}:
                </span>
                <input
                  name={i?.label}
                  value={i?.value}
                  disabled
                  className="primary-font-regular seller-font-size-regular"
                />
              </div>
            );
          })}
        </div>
        <div className="grow-customer-details-info-column"></div>
      </div>
      <span className="primary-font-semibold seller-font-size-regular">
        Address
      </span>
      <div className="grow-customer-details-divider" />
      <div className="grow-customer-details-info-tab-container">
        <div className="grow-customer-details-info-column"></div>
        <div className="grow-customer-details-info-column"></div>
      </div>
    </div>
  );
};

const Input = ({ inputVal }: { inputVal: string }) => {
  const [val, setVal] = useState('');
  useEffect(() => {
    if (inputVal) {
      setVal(inputVal);
    }
  }, [inputVal]);
  return <input value={val} onChange={(e) => setVal(e?.target?.value)} />;
};
