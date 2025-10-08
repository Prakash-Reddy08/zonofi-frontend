import { InputAdornment, TextField } from '@mui/material';
import { ThemeContext, ToastType, TostMsg, colors } from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import {
  SignedUrlResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyGetSignedUrlListQuery,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { QrImageList } from './qr-image-list';
import { i18nService } from '@zonofi/i18n';

type ImageSelection = SignedUrlResponse & { id: string };

interface RequestPaymentProps {
  publishMessage: (amount: number, url: string, note?: string) => void;
  amount?: number;
  selected: ImageSelection;
  setSelected: (vl: ImageSelection) => void;
  setToastMsg?: React.Dispatch<React.SetStateAction<TostMsg>>;
}

export const RequestPayment: React.FC<RequestPaymentProps> = ({
  publishMessage,
  amount,
  selected,
  setSelected,
  setToastMsg,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [value, setValue] = useState(amount ? amount.toString() : '');
  const [note, setNote] = useState('');
  const [qrCodes, setQrCodes] = useState<ImageSelection[]>([]);
  const channel = useAppSelector(getCurrentChannel);
  const [fetch, response] = useLazyGetSignedUrlListQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const { customerId } = channel || {};

  const onBlur = (val: string) => {
    if (!isNaN(Number(val))) {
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
      setQrCodes(qrFiles);
      if (_.isUndefined(selected)) setSelected(qrFiles?.[0]);
    }
  }, [response]);

  return (
    <div className="request-payment-view">
      <div className="payment-form">
        <div
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
            fontSize: 14,
          }}
        >
          Payment Details
        </div>
        <TextField
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={(e) => onBlur(e.target.value)}
          id="outlined-basic"
          label="Invoice Amount"
          variant="outlined"
          required={true}
          placeholder="Enter amount"
          name={'invoiceAmount'}
          inputProps={{
            style: { fontSize: 13 },
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
            startAdornment: (
              <InputAdornment position="start">
                <span style={{ fontSize: '13px' }}>
                  {i18nService.getCurrencySymbol()}
                </span>
              </InputAdornment>
            ),
          }}
          style={{
            flex: 1,
            ...theme.fontConfig.regular,
            width: '90%',
          }}
        />
        <TextField
          value={note}
          onChange={(e) => setNote(e.target.value)}
          id="outlined-multiline-static"
          variant="outlined"
          label="Note"
          multiline
          rows={3}
          placeholder="Enter message"
          name={'note'}
          inputProps={{
            style: { fontSize: 13 },
            maxLength: 250,
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
          }}
          style={{
            flex: 1,
            ...theme.fontConfig.regular,
            width: '90%',
          }}
        />
        <button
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
              setToastMsg &&
                setToastMsg({
                  toast: true,
                  toastType: ToastType.ERROR,
                  msg: `${channel?.channelName ?? 'customer'} is Locked`,
                  title: `Error`,
                });
            }
          }}
        >
          Send Payment Request
        </button>
      </div>
      <QrImageList
        selected={selected}
        setSelected={setSelected}
        qrCodes={qrCodes}
        fetchUploadedFiles={fetchUploadedFiles}
      />
    </div>
  );
};
