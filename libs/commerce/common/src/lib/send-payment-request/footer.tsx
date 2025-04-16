import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';
import './send-payment.scss';

interface FooterProps {
  selectedIds: string[];
  clearSelection: () => void;
  tab: number;
  fromInvoices: boolean;
  onSendPaymentRequest: () => void;
  buttonDisabled: boolean;
  upiCount: number;
  bankAccountCount: number;
  setFromInvoices: React.Dispatch<React.SetStateAction<boolean>>;
  showBackIcon: boolean;
  isLoading: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  selectedIds,
  clearSelection,
  onSendPaymentRequest,
  buttonDisabled,
  tab,
  fromInvoices,
  upiCount,
  bankAccountCount,
  setFromInvoices,
  showBackIcon,
  isLoading,
}) => {
  return (
    <div className="send-payment-request-footer-container">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={
            tab === 1 && !fromInvoices
              ? selectedIds?.length > 0
                ? `${selectedIds?.length} Invoices Selected`
                : ''
              : `${upiCount > 0 || bankAccountCount > 0 ? 'Selected:' : ''}${
                  upiCount > 0 ? ` UPI-${upiCount}` : ''
                }${upiCount > 0 && bankAccountCount > 0 ? ',' : ''}${
                  bankAccountCount > 0
                    ? ` Bank Account-${bankAccountCount}`
                    : ''
                }`
          }
          fontColor="#fff"
          fontSize="12px"
        />
        {(tab === 1 && selectedIds?.length > 0 && !fromInvoices) ? (
          <GetString
            text="Clear Selction"
            fontSize="12px"
            fontColor="#DD360C"
            style={{ ...globalStyles.mL6, cursor: 'pointer' }}
            onClick={clearSelection}
          />
        ) : null}
      </div>

      {tab === 0 || fromInvoices ? (
        (fromInvoices && showBackIcon) ? (
          <DualButton
            primary={{
              text: 'Back',
              onClick: () => {
                setFromInvoices(false);
              },
              disabled: false,
              backgroundColor: 'transparent',
              border: '1px solid #32A7E8',
              borderRadius: '4px',
              height: '43px',
              fontColor: '#32A7E8',
            }}
            secondary={{
              text: 'Send Payment Request',
              onClick: () => {
                onSendPaymentRequest();
              },
              disabled: buttonDisabled,
              backgroundColor: buttonDisabled ? '#999' : '#32A7E8',
              borderRadius: '4px',
              height: '43px',
            }}
          />
        ) : (
          <DualButton
            primary={{
              text: isLoading ? 'Sending...' : 'Send Payment Request',
              onClick: () => {
                onSendPaymentRequest();
              },
              disabled: buttonDisabled,
              backgroundColor: buttonDisabled ? '#999' : '#32A7E8',
              borderRadius: '4px',
              height: '43px',
            }}
          />
        )
      ) : (
        <DualButton
          primary={{
            text: 'Continue',
            onClick: () => {
              setFromInvoices(true);
            },
            disabled: selectedIds?.length === 0,
            backgroundColor: selectedIds?.length === 0 ? '#999' : '#32A7E8',
            borderRadius: '4px',
            height: '43px',
          }}
        />
      )}
    </div>
  );
};
