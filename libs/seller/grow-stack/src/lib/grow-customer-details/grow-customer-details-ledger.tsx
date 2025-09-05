import { getFormattedAmount } from '@zonofi/common';
import React from 'react';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerDetailsLedger: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  console.log('params: ', params);

  console.log('customerId: ', params?.get('id'));

  const infoMap = [
    {
      label: 'Contact Name',
      value: 'Gupta Raj',
    },
    {
      label: 'Phone No.',
      value: '+91 8345209876',
    },
    {
      label: 'Email ID',
      value: 'guptadist@yahoo.com',
    },
  ];

  return (
    <div className="grow-customer-details-container grow-customer-details-ledger">
      <div className="grow-customer-details-ledger-details primary-font-semibold">
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small">Credit Limit</span>
          <span>{getFormattedAmount(10000)}</span>
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small">Opening Balance</span>
          <span>{getFormattedAmount(10000)}</span>
        </div>
        <div className="grow-customer-details-ledger-details-container">
          <span className="seller-font-size-small">To Receive</span>
          <span>{getFormattedAmount(10000)}</span>
        </div>
      </div>
      <div className="grow-customer-details-info">
        <span className="seller-font-size-regular primary-font-semibold">
          Customer Details
        </span>
        <div className="grow-customer-details-divider" />
        <div className="grow-customer-details-info-column">
          {infoMap?.map((i) => {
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
      </div>
    </div>
  );
};
