import React, { useContext } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import {
  MessageType,
  RadioButton,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { InputAdornment, TextField } from '@mui/material';
import { MediaPreview } from '../../../media-preview';

export const ChatActionCreateInvoiceForm: React.FC<{
  invoiceDetails: {
    invoiceNumber: string;
    invoiceAmount: string;
    invoiceDate: string;
    dueDate: string;
    disableAmount: boolean;
    uploadType: 'image' | 'file';
  };
  onChange: (val: string, name: string) => any;
  errorInput: string;
  onUpload: () => any;
  uploadedFiles: any[];
  handleRemoveFile: (index: number) => any;
}> = ({
  invoiceDetails,
  onChange,
  errorInput,
  onUpload,
  uploadedFiles,
  handleRemoveFile,
}) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div
      style={{
        marginTop: 24,
        marginBottom: 24,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
      }}
    >
      <span
        style={{
          marginBottom: 16,
          ...theme.fontConfig.semiBold,
        }}
        className="comms-font-size-medium"
      >
        Invoice Details
      </span>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <TextField
          className="chat-action-invoice-number-input"
          label={'Invoice Number'}
          variant="outlined"
          placeholder="Enter number"
          name={'invoiceNumber'}
          value={invoiceDetails?.invoiceNumber}
          inputProps={{
            style: { fontSize: 13 },
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
          }}
          onChange={(e) => onChange(e?.target?.value, 'invoiceNumber')}
          style={{
            flex: 1,
            marginBottom: 15,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          error={errorInput === 'invoiceNumber' || false}
          helperText={errorInput === 'invoiceNumber' ? 'Required field' : null}
        />
        <TextField
          label={'Invoice Amount'}
          variant="outlined"
          placeholder="Enter amount"
          name={'invoiceAmount'}
          value={invoiceDetails?.invoiceAmount}
          inputProps={{
            style: { fontSize: 13 },
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
            startAdornment: (
              <InputAdornment position="start">
                <span style={{ fontSize: '13px' }}>&#8377;</span>
              </InputAdornment>
            ),
          }}
          onChange={(e) => onChange(e?.target?.value, 'invoiceAmount')}
          style={{
            flex: 1,
            marginBottom: 15,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          error={errorInput === 'invoiceAmount' || false}
          helperText={errorInput === 'invoiceAmount' ? 'Required field' : null}
          disabled={invoiceDetails?.disableAmount}
        />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label={'Invoice Date'}
            value={
              invoiceDetails?.invoiceDate
                ? dayjs(invoiceDetails?.invoiceDate)
                : null
            }
            format="DD/MM/YYYY"
            onChange={(e: any) => {
              onChange(e, 'invoiceDate');
            }}
            slotProps={{
              textField: {
                error: errorInput === 'invoiceDate' || false,
                helperText:
                  errorInput === 'invoiceDate' ? 'Required field' : null,
              },
            }}
            sx={{
              marginBottom: '15px',
              fontSize: '13px',
              flex: 1,
              fontFamily: theme.fontConfig.regular.fontFamily,
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                fontSize: 13,
                borderRadius: '10px', // Set your desired border radius here
              },
            }}
          />
        </LocalizationProvider>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label={'Due Date'}
            value={
              invoiceDetails?.dueDate ? dayjs(invoiceDetails?.dueDate) : null
            }
            format="DD/MM/YYYY"
            onChange={(e: any) => {
              onChange(e, 'dueDate');
            }}
            slotProps={{
              textField: {
                error: errorInput === 'dueDate' || false,
                helperText: errorInput === 'dueDate' ? 'Required field' : null,
              },
            }}
            sx={{
              marginBottom: '20px',
              fontSize: '13px',
              flex: 1,
              fontFamily: theme.fontConfig.regular.fontFamily,
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                fontSize: 13,
                borderRadius: '10px', // Set your desired border radius here
              },
            }}
          />
        </LocalizationProvider>
      </div>
      <span
        style={{
          marginBottom: 16,
          ...theme.fontConfig.semiBold,
        }}
        className="comms-font-size-medium"
      >
        Upload Invoice
      </span>
      <div
        style={{
          display: 'flex',
          width: 130,
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <RadioButton
          isSelected={invoiceDetails?.uploadType === 'image'}
          onPress={() => onChange('image', 'uploadType')}
          text="Image"
          size={18}
        />
        <RadioButton
          isSelected={invoiceDetails?.uploadType === 'file'}
          onPress={() => onChange('file', 'uploadType')}
          text="File"
          size={18}
        />
      </div>
      <div
        style={{
          display: 'flex',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            border: '1px dashed #29346280',
            borderRadius: 4,
            background: '#f7f9fd',
            width: 60,
            height: 60,
            marginTop: 10,
            marginRight: 10,
            cursor: 'pointer',
          }}
          onClick={onUpload}
        >
          <img
            src={SHARED_SVGS.UploadIcon}
            style={{ flex: 1 }}
            width={30}
            height={30}
          />
        </div>
        <MediaPreview
          type={MessageType.MEDIA}
          files={uploadedFiles}
          handleRemoveFile={handleRemoveFile}
        />
      </div>
      {errorInput === 'uploadInvoice' && (
        <span
          style={{
            ...theme.fontConfig.regular,
            color: colors.persianRed.color,
            marginTop: 5,
          }}
          className="comms-font-size-small"
        >
          Please upload an invoice
        </span>
      )}
    </div>
  );
};
