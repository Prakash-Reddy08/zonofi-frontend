import { SHARED_SVGS } from '@zonofi/shared';
import { ZoSelect } from '@zonofi/zo-components';
import React from 'react';

export const SelectPaymentReceiver: React.FC = () => {
  return (
    <div className="select-payment-receiver">
      <div className="select-payment-receiver-header">
        <div className="select-payment-receiver-header-left">
          <span className="select-payment-receiver-header-left-text primary-font-semibold">
            Select payment receiver user
          </span>
          <img
            src={SHARED_SVGS.InfoGrey}
            alt=""
            className="select-payment-receiver-header-left-icon"
          />
        </div>
      </div>
      <div className="set-payment-reminder-drawer-seperator"></div>
      <div className="select-payment-receiver-body">
        <span className="select-payment-receiver-body-text">
          Choose whose UPI & Bank details should be used when sending payment
          requests.
        </span>
        <ZoSelect
          options={[]}
          value={''}
          onSelectValue={() => {}}
          placeholder={'Seller'}
        />
      </div>
    </div>
  );
};
