import React, { useContext } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { ThemeContext } from '@zonofi/shared';
import { InputAdornment, TextField } from '@mui/material';

export const ChatActionCreateInvoiceForm: React.FC<{
  invoiceDetails: {
    invoiceNumber: string;
    invoiceAmount: string;
    invoiceDate: string;
    dueDate: string;
    disableAmount: boolean;
  };
  onChange: (val: string, name: string) => any;
  errorInput: string;
}> = ({ invoiceDetails, onChange, errorInput }) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div
      style={{
        padding: 24,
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
      </div>
    </div>
  );
};
