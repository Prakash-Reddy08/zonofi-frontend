import { InputAdornment } from '@mui/material';
import {
  SHARED_SVGS,
  Theme,
  TostMsg,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import {
  SignedUrlResponse,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import BankSelection, { BankSelectionAccount, BankSelectionUPIAccount } from './bank-selection';

type ImageSelection = SignedUrlResponse & { id: string };

interface SendPaymentRequestProps {
  setToastMsg?: React.Dispatch<React.SetStateAction<TostMsg>>;
  invoiceCount?: number;
  setAmountValue: React.Dispatch<React.SetStateAction<string>>;
  amountValue: string;
  setNote: React.Dispatch<React.SetStateAction<string>>;
  note: string;
  theme: Theme;
  setSelectedBank: React.Dispatch<React.SetStateAction<string>>;
  selectedBank: string;
  setSelectedUPI: React.Dispatch<React.SetStateAction<string>>;
  selectedUPI: string;
  upiAccounts: BankSelectionUPIAccount[];
  bankAccounts: BankSelectionAccount[];
}

export const SendPaymentRequest: React.FC<SendPaymentRequestProps> = ({
  setToastMsg,
  invoiceCount,
  setAmountValue,
  amountValue,
  setNote,
  note,
  theme,
  upiAccounts,
  bankAccounts,
  setSelectedUPI,
  setSelectedBank,
  selectedUPI,
  selectedBank,
}) => {

  // const disabled = useMemo(
  //   () => _.isEmpty(value) || _.isUndefined(selected),
  //   [value, selected]
  // )


  return (
    <div className="accordion-item">
      <div className="header-card">
        <div className="title">
          <GetString
            fontSize="16px"
            fontStyle={'semibold'}
            text="Send payment request for the pending invoices"
          />
          <GetString
            fontSize="12px"
            text="Enter amount to be received by the payee"
          />
        </div>
      </div>
      <div className="panel">
        <div className="request-payment-view">
          <div className="payment-form">
            <ZoInputText
              name="Invoice Amount"
              title="Invoice Amount"
              value={amountValue}
              inputFieldProps={{
                name: 'Invoice Amount',
                value: amountValue,
                onChange: (e) => setAmountValue(e.target.value),
                type: 'text',
              }}
              inputType={'number'}
              placeholder="Enter"
              required={true}
              onFocus={() => {}}
              onBlur={(val) => { }}
              customZoInputContainerStyle={{ width: 220 }}
              startAdornment={
                <div>
                  <InputAdornment position="start">
                    <span style={{ fontSize: '13px' }}>&#8377;</span>
                  </InputAdornment>
                </div>
              }
            />
            <ZoInputText
              name="Notes"
              title="Notes"
              value={note}
              inputFieldProps={{
                name: 'Notes',
                value: note,
                onChange: (e) => setNote(e.target.value),
                type: 'text',
              }}
              placeholder="Enter message"
              required={true}
              onFocus={() => {}}
              onBlur={(e) => {}}
              customZoInputContainerStyle={{ width: '100%' }}
            />

        
          </div>
          {invoiceCount ? (
            <div className="payment-strip">
              <img
                src={SHARED_SVGS.InfoIcon}
                style={{ width: 12, height: 12, ...globalStyles.mR12 }}
              />
              <GetString
                text={`The displayed invoice amount is the total due for the ${invoiceCount} selected invoices.`}
                fontSize="12px"
              />
            </div>
          ) : null}
        </div>
        <div className="header-card">
          <div className="title">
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

          <div className="button" onClick={() => {}}>
            <div style={theme.fontConfig.semiBold} className="create-button">
              +
            </div>
            <div style={theme.fontConfig.semiBold} className="create-text">
              Add New
            </div>
          </div>
        </div>
        <div className="payment-list">
          <BankSelection
            upiAccounts={upiAccounts}
            bankAccounts={bankAccounts}
            setSelectedUPI={setSelectedUPI}
            setSelectedBank={setSelectedBank}
            selectedUPI={selectedUPI}
            selectedBank={selectedBank}
          />
        </div>
      </div>
    </div>
  );
};

    {/* <button
          className="send-payment-request"
          disabled={disabled}
          style={{
            ...theme.fontConfig.semiBold,
            backgroundColor: disabled
              ? theme.disabledButton.background
              : theme.secondary,
            color: disabled ? theme.disabledButton.text : colors.white.color,
          }}
          onClick={() => {
            if (!channel?.isLockedCustomer) {
              publishMessage(Number(value), selected?.file, note);
            } else {
              setToastMsg && setToastMsg({
                toast: true,
                toastType: ToastType.ERROR,
                msg: `${channel?.channelName ?? 'customer'} is Locked`,
                title: `Error`,
              });
            }
          }}
        >
          Send Payment Request
        </button> */}
