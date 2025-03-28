import { InputAdornment } from '@mui/material';
import { SHARED_SVGS, Theme, TostMsg, globalStyles } from '@zonofi/shared';
import React from 'react';
import { SignedUrlResponse } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import BankSelection, {
  BankSelectionAccount,
  BankSelectionUPIAccount,
} from './bank-selection';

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
  upiActions: {
    text: string;
    icon: string;
    onClick: (id: any) => void;
  }[];
  bankActions: {
    text: string;
    icon: string;
    onClick: (id: any) => void;
  }[];
  onOpenDrawer: () => void;
  getAccountsLoading: boolean;
  multiSelection?: boolean;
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
  upiActions,
  bankActions,
  onOpenDrawer,
  getAccountsLoading,
  multiSelection = false,
}) => {
  return (
    <div className="accordion-item">
      {!multiSelection && (
        <div className="header-card">
          <div className="title">
            <GetString
              fontSize="16px"
              fontStyle={'semibold'}
              text="Amount to be Received"
            />
            <GetString
              fontSize="12px"
              text="Enter amount to be received by the payee"
            />
          </div>
        </div>
      )}

      <div className="panel">
        {!multiSelection && (
          <>
            <div className="request-payment-view">
              <div className="payment-form">
                <ZoInputText
                  name="Amount"
                  title="Amount"
                  value={amountValue}
                  inputFieldProps={{
                    name: 'Amount',
                    value: amountValue,
                    onChange: (e) => {
                      if (
                        e.target.value === '' ||
                        !isNaN(Number(e.target.value))
                      ) {
                        setAmountValue(e.target.value);
                      }
                    },
                    type: 'text',
                  }}
                  inputType={'number'}
                  placeholder="Enter"
                  required={true}
                  onFocus={() => {}}
                  onBlur={(val) => {}}
                  customZoInputContainerStyle={{ width: 220 }}
                  focusInput={true}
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
                  required={false}
                  onFocus={() => {}}
                  onBlur={(e) => {}}
                  customZoInputContainerStyle={{ width: '100%' }}
                />
              </div>
              {invoiceCount && invoiceCount > 0 && amountValue ? (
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

              <div
                className="button"
                onClick={() => {
                  onOpenDrawer();
                }}
              >
                <div
                  style={theme.fontConfig.semiBold}
                  className="create-button"
                >
                  +
                </div>
                <div style={theme.fontConfig.semiBold} className="create-text">
                  Add New
                </div>
              </div>
            </div>
          </>
        )}

        <div
          className="payment-list"
          style={{
            ...(multiSelection
              ? { maxHeight: '74vh', ...globalStyles.pT20 }
              : {}),
          }}
        >
          <BankSelection
            upiAccounts={upiAccounts}
            bankAccounts={bankAccounts}
            setSelectedUPI={setSelectedUPI}
            setSelectedBank={setSelectedBank}
            selectedUPI={selectedUPI}
            selectedBank={selectedBank}
            onOpenDrawer={onOpenDrawer}
            upiActions={upiActions}
            bankActions={bankActions}
            getAccountsLoading={getAccountsLoading}
          />
        </div>
      </div>
    </div>
  );
};
