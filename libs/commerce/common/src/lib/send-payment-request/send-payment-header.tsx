import { SHARED_SVGS, globalStyles } from '@zonofi/shared';

import React from 'react';
import { GetString } from '@zonofi/zo-components';

interface SendPaymentHeaderProps {
  onCloseActionDrawer: () => void;
  onOpenDrawer: () => void;
}

export const SendPaymentHeader: React.FC<SendPaymentHeaderProps> = ({
  onCloseActionDrawer,
  onOpenDrawer,
}) => {
  return (
    <div
      style={{
        backgroundColor: '#fff',
        ...globalStyles.mB14,
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
      }}
    >
      <div
        className="header"
        style={{
          ...globalStyles.m0,
          ...globalStyles.p16,
        }}
      >
        <div
          style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
        >
          <GetString
            fontSize="16px"
            fontStyle={'semibold'}
            text="Receive Payment To"
          />
          <GetString
            fontSize="12px"
            text="Select UPI or bank account to receive"
          />
        </div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <div
            className="create-bank-account-header-button"
            onClick={() => {
              onOpenDrawer();
            }}
          >
            <div className="create-button primary-font-semibold">+</div>
            <div className="create-text primary-font-semibold">Add New</div>
          </div>
          <img
            src={SHARED_SVGS.CrossIcon}
            style={{ cursor: 'pointer' }}
            onClick={onCloseActionDrawer}
          />
        </div>
      </div>
    </div>
  );
};
