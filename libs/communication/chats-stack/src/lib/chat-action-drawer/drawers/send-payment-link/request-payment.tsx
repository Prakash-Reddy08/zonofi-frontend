import { InputAdornment, TextField, Tooltip } from '@mui/material';
import {
  SHARED_SVGS,
  ThemeContext,
  ToastType,
  TostMsg,
  colors,
  globalStyles,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import { QrImageList } from './qr-image-list';
import {
  SignedUrlResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetSignedUrlListQuery,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { GetString, ZoInputText } from '@zonofi/zo-components';
import BankSelection from './bank-selection';
import { i18nService } from '@zonofi/i18n';

type ImageSelection = SignedUrlResponse & { id: string };

interface RequestPaymentProps {
  publishMessage: (amount: number, url: string, note?: string) => void;
  amount?: number;
  selected: ImageSelection;
  setSelected: (vl: ImageSelection) => void;
  setToastMsg?: React.Dispatch<React.SetStateAction<TostMsg>>;
  invoiceCount?: number;
}

export const RequestPayment: React.FC<RequestPaymentProps> = ({
  publishMessage,
  amount,
  selected,
  setSelected,
  setToastMsg,
  invoiceCount,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [value, setValue] = useState(amount ? amount.toString() : '');
  const [note, setNote] = useState('');
  const [selectedUPI, setSelectedUPI] = useState<string>('');
  const [selectedBank, setSelectedBank] = useState<string>('');

  const upiAccounts = [
    {
      id: '1',
      name: 'Sreedhar Enterprises',
      upiId: 'sreedhar.enterprises@ybl',
      verified: true,
      default: true,
    },
    {
      id: '2',
      name: 'Karthik Studios',
      upiId: 'karthikstudios@okaxis',
      verified: true,
      default: false,
    },
    {
      id: '3',
      name: 'Kajal Agarwal',
      upiId: 'kajal@gpay',
      verified: true,
      default: false,
    },
    {
      id: '4',
      name: 'Ranveer Singh',
      upiId: 'ranveer45@ybl',
      verified: true,
      default: false,
    },
  ];

  useEffect(() => {
    const selectedUpiId =
      upiAccounts.find((upi) => upi.default)?.id || upiAccounts[0]?.id;
    const selectedBankAccountId =
      bankAccounts.find((bank) => bank.default)?.id || bankAccounts[0]?.id;
    setSelectedUPI(selectedUpiId);
    setSelectedBank(selectedBankAccountId);
  }, []);

  const bankAccounts = [
    {
      id: '1',
      bankName: 'HDFC BANK',
      accountName: 'Sridhar Enterprises',
      accountNumber: '********9023',
      branchCode: 'HDFC003796',
      default: true,
    },
    {
      id: '2',
      bankName: 'ICICI BANK',
      accountName: 'Sridhar Enterprises',
      accountNumber: '********9023',
      branchCode: 'ICICI003796',
      default: false,
    },
    {
      id: '3',
      bankName: 'KOTAK BANK',
      accountName: 'Sridhar Enterprises',
      accountNumber: '********9023',
      branchCode: 'KOTB003796',
      default: false,
    },
    {
      id: '4',
      bankName: 'IDFC BANK',
      accountName: 'Sridhar Enterprises',
      accountNumber: '********9023',
      branchCode: 'IDFC003796',
      default: false,
    },
  ];

  const channel = useAppSelector(getCurrentChannel);
  const [fetch, response] = useLazyGetSignedUrlListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const { customerId } = channel || {};

  const onBlur = (val: string) => {
    if (!isNaN(Number(val)) && Number(val) >= 0) {
      setValue(val);
    } else {
      setValue('');
    }
  };

  const disabled = useMemo(
    () => _.isEmpty(value) || _.isUndefined(selected),
    [value, selected]
  );

  const fetchUploadedFiles = () => {
    fetch({
      id: 'payment',
      destination: 'workspaces',
      path: `workspaces/${workspaceId}`,
      customerId: customerId,
    });
  };

  useEffect(() => {
    fetchUploadedFiles();
  }, []);

  useEffect(() => {
    if (response?.isSuccess && response?.data) {
      const qrFiles = response?.data?.map((item, index) => ({
        ...item,
        id: index.toString(),
      }));
      // setQrCodes(qrFiles);
      if (_.isUndefined(selected)) setSelected(qrFiles?.[0]);
    }
  }, [response]);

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
              value={value}
              inputFieldProps={{
                name: 'Invoice Amount',
                value: value,
                onChange: (e) => {
                  if (e.target.value === '' || !isNaN(Number(e.target.value))) {
                    setValue(e.target.value);
                  }
                },
                type: 'text',
              }}
              placeholder="Enter"
              required={true}
              onFocus={() => {}}
              onBlur={(e) => onBlur(e.target.value)}
              customZoInputContainerStyle={{ width: 220 }}
              startAdornment={
                <div>
                  <InputAdornment position="start">
                    <span style={{ fontSize: '13px' }}>
                      {i18nService.getCurrencySymbol()}
                    </span>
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
              onBlur={(e) => onBlur(e.target.value)}
              customZoInputContainerStyle={{ width: '100%' }}
            />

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
          </div>
          {invoiceCount && (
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
          )}

          {/* <QrImageList
        selected={selected}
        setSelected={setSelected}
        qrCodes={qrCodes}
        fetchUploadedFiles={fetchUploadedFiles}
      /> */}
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
