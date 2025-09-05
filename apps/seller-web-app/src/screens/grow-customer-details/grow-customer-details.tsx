import React from 'react';
import './grow-customer-details.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import {
  GrowCustomerDetailsConversations,
  GrowCustomerDetailsExtraInfo,
  GrowCustomerDetailsLedger,
} from '@zonofi/grow-stack';

export const GrowCustomerDetails: React.FC = () => {
  const navigate = useNavigate();

  const onBack = () => {
    navigate(ALL_ROUTES.GROW_DASHBOARD.path);
  };

  return (
    <div className="grow-customer-details">
      <div className="grow-customer-details-header" onClick={onBack}>
        <Z_SVGS.CloseCross />
        <span className="seller-font-size-heading primary-font-semibold">
          Kalavathi Traders
        </span>
      </div>
      <div className="grow-customer-details-body">
        <div className="grow-customer-details-body-left">
          <GrowCustomerDetailsLedger />
          <GrowCustomerDetailsExtraInfo />
        </div>
        <div className="grow-customer-details-body-right">
          <GrowCustomerDetailsConversations />
          <GrowCustomerDetailsConversations />
        </div>
      </div>
    </div>
  );
};
